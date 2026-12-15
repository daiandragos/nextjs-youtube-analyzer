import { ChannelDetailsResponse, Video, VideosResponse } from "@/types/video";
import { youtubeFetch } from "./youtube-fetch";

type PlaylistItemsResponse = {
  items: Video[];
  nextPageToken?: string;
};

const API_KEY = process.env.YOUTUBE_API_KEY;

export async function getChannelDetails(channelId: string) {
  const url = new URL(`${process.env.YOUTUBE_API_URL}/channels`);

  url.searchParams.set(
    "part",
    "snippet,statistics,contentDetails,brandingSettings",
  );
  url.searchParams.set("id", channelId);
  url.searchParams.set("key", API_KEY!);

  return youtubeFetch<ChannelDetailsResponse>(url, 3600);
}

export function getOldestVideo(videos: Video[]) {
  let oldestVideo: Video | null = null;
  let oldestDate = new Date(Date.now());
  for (const video of videos) {
    const datePublished = new Date(video.snippet.publishedAt);
    if (datePublished < oldestDate) {
      oldestVideo = video;
      oldestDate = datePublished;
    }
  }
  return oldestVideo;
}
export function getNewestVideo(videos: Video[]) {
  let newestVideo: Video | null = null;
  let newestDate = new Date(2005, 11);
  for (const video of videos) {
    const datePublished = new Date(video.snippet.publishedAt);
    if (datePublished > newestDate) {
      newestVideo = video;
      newestDate = datePublished;
    }
  }

  return newestVideo;
}

export function getUploadPatterns(videos: Video[]) {
  // create an array of 7 elements, each representing a day of the week, initialized to 0
  const uploadPatterns: number[] = [0, 0, 0, 0, 0, 0, 0];
  for (const video of videos) {
    const datePublished = new Date(video.snippet.publishedAt);
    const dayOfWeek = datePublished.getUTCDay();
    uploadPatterns[dayOfWeek]++;
  }

  return uploadPatterns;
}

async function fetchVideoBatch(batch: string[]) {
  const url = new URL(`${process.env.YOUTUBE_API_URL}/videos`);
  url.searchParams.set("part", "snippet,statistics,contentDetails");
  url.searchParams.set("id", batch.join(","));
  url.searchParams.set("key", API_KEY!);

  const data = await youtubeFetch<VideosResponse>(url, 1800);

  if (!Array.isArray(data.items)) {
    throw new Error("Invalid video statistics response");
  }

  return data.items;
}

function getAllVideoStats(allVideoDetails: Video[]) {
  let mostViewedVideo: Video | null = null;
  let mostLikedVideo: Video | null = null;
  let mostCommentedVideo: Video | null = null;
  let mostPopularVideo: Video | null = null;
  let highestViewCount = 0;
  let highestLikeCount = 0;
  let highestCommentCount = 0;
  let highestPopularityScore = 0;
  for (const videoData of allVideoDetails) {
    const stats = videoData.statistics;

    if (!stats) continue;

    const views = Number(stats.viewCount ?? 0);
    const likes = Number(stats.likeCount ?? 0);
    const comments = Number(stats.commentCount ?? 0);

    if (views > highestViewCount) {
      mostViewedVideo = videoData;
      highestViewCount = views;
    }
    if (likes > highestLikeCount) {
      mostLikedVideo = videoData;
      highestLikeCount = likes;
    }

    if (comments > highestCommentCount) {
      mostCommentedVideo = videoData;
      highestCommentCount = comments;
    }

    // calculate popularity score based on views, likes, and comments
    const popularityScore = views > 0 ? ((likes + comments) / views) * 100 : 0;

    if (popularityScore > highestPopularityScore) {
      highestPopularityScore = popularityScore;
      mostPopularVideo = videoData;
    }
  }

  return {
    mostViewedVideo,
    mostLikedVideo,
    mostCommentedVideo,
    mostPopularVideo,
  };
}

export async function getAllVideosWithStats(playlistId: string) {
  const videos: Video[] = [];
  let pendingRequests: Promise<Video[]>[] = [];

  const concurrencyLimit = 10;
  const allVideoDetails: Video[] = [];

  let nextPageToken = "";
  try {
    do {
      const url = new URL(`${process.env.YOUTUBE_API_URL}/playlistItems`);

      url.searchParams.set("part", "snippet,contentDetails");
      url.searchParams.set("playlistId", playlistId);
      url.searchParams.set("maxResults", "50");
      url.searchParams.set("key", API_KEY!);

      if (nextPageToken) {
        url.searchParams.set("pageToken", nextPageToken);
      }

      const data = await youtubeFetch<PlaylistItemsResponse>(url, 3600);

      if (!Array.isArray(data.items)) {
        throw new Error("Invalid playlist response");
      }

      videos.push(...data.items);

      const videoIds = data.items.map((video) => video.contentDetails.videoId);
      if (videoIds.length > 0) {
        const request = fetchVideoBatch(videoIds);

        void request.catch(() => {});

        pendingRequests.push(request);
      }
      if (pendingRequests.length >= concurrencyLimit) {
        const results = await Promise.all(pendingRequests);
        allVideoDetails.push(...results.flat());
        pendingRequests = [];
      }

      nextPageToken = data.nextPageToken ?? "";
    } while (nextPageToken);

    const videosWithStatsPromise = Promise.all(pendingRequests)
      .then((remainingResults) => {
        allVideoDetails.push(...remainingResults.flat());
        return getAllVideoStats(allVideoDetails);
      })
      .catch(async (error) => {
        await Promise.allSettled(pendingRequests);
        throw error;
      });
    void videosWithStatsPromise.catch(() => {});
    return { videos, videosWithStatsPromise };
  } catch (error) {
    await Promise.allSettled(pendingRequests);

    throw error;
  }
}
