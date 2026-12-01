import VideoCard from "@/components/videos/video-card";
import UploadPatterns from "@/components/videos/upload-patterns";
import {
  getAllVideos,
  getOldestVideo,
  getNewestVideo,
  getPopularVideos,
  getUploadPatterns,
} from "@/lib/youtube";
import { YouTubeApiError } from "@/lib/errors/youtube-api-error";
import QuotaExceeded from "@/components/errors/quota-exceeded";

const Videos = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  try {
    const videos = await getAllVideos(id);
    const oldestVideo = getOldestVideo(videos);
    const newestVideo = getNewestVideo(videos);
    const {
      mostViewedVideo,
      mostLikedVideo,
      mostCommentedVideo,
      mostPopularVideo,
    } = await getPopularVideos(videos);

    const videoCards = [
      {
        title: "Newest",
        videoTitle: newestVideo?.snippet.title,
        videoId: newestVideo?.contentDetails.videoId,
      },
      {
        title: "Oldest",
        videoTitle: oldestVideo?.snippet.title,
        videoId: oldestVideo?.contentDetails.videoId,
      },

      {
        title: "Most Popular",
        videoTitle: mostPopularVideo?.snippet.title,
        videoId: mostPopularVideo?.id,
      },
      {
        title: "Most Viewed",
        videoTitle: mostViewedVideo?.snippet.title,
        videoId: mostViewedVideo?.id,
      },
      {
        title: "Most Liked",
        videoTitle: mostLikedVideo?.snippet.title,
        videoId: mostLikedVideo?.id,
      },
      {
        title: "Most Commented",
        videoTitle: mostCommentedVideo?.snippet.title,
        videoId: mostCommentedVideo?.id,
      },
    ];

    return (
      <>
        <UploadPatterns patterns={getUploadPatterns(videos)} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 max-w-[85%] md:max-w-[90%] lg:max-w-[95%] mx-auto">
          {videoCards.map((videoCard, index) => (
            <VideoCard
              key={index}
              title={videoCard.title}
              videoTitle={videoCard.videoTitle}
              videoId={videoCard.videoId}
            />
          ))}
        </div>
      </>
    );
  } catch (error) {
    if (error instanceof YouTubeApiError && error.reason === "quotaExceeded") {
      return <QuotaExceeded />;
    }

    throw error;
  }
};

export default Videos;
