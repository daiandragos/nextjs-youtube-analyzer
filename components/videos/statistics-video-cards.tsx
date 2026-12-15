import VideoCard from "./video-card";
import { getAllVideosWithStats } from "@/lib/youtube";
import { YouTubeApiError } from "@/lib/errors/youtube-api-error";
import QuotaExceeded from "../errors/quota-exceeded";

type StatisticsPromise = Awaited<
  ReturnType<typeof getAllVideosWithStats>
>["videosWithStatsPromise"];

export default async function StatisticsVideoCards({
  videosWithStatsPromise,
}: {
  videosWithStatsPromise: StatisticsPromise;
}) {
  let stats;

  try {
    stats = await videosWithStatsPromise;
  } catch (error) {
    if (error instanceof YouTubeApiError && error.reason === "quotaExceeded") {
      return (
        <div className="col-span-full">
          <QuotaExceeded />
        </div>
      );
    }
    throw error;
  }

  const {
    mostPopularVideo,
    mostViewedVideo,
    mostLikedVideo,
    mostCommentedVideo,
  } = stats;

  const videoCards = [
    {
      title: "Most Popular",
      video: mostPopularVideo,
    },
    {
      title: "Most Viewed",
      video: mostViewedVideo,
    },
    {
      title: "Most Liked",
      video: mostLikedVideo,
    },
    {
      title: "Most Commented",
      video: mostCommentedVideo,
    },
  ];

  return (
    <>
      {videoCards.map(({ title, video }) => (
        <VideoCard
          key={title}
          title={title}
          videoTitle={video?.snippet.title}
          videoId={video?.id}
        />
      ))}
    </>
  );
}
