import { Suspense } from "react";
import ChronologicalVideoCards from "@/components/videos/chronological-video-cards";
import StatisticsVideoCards from "@/components/videos/statistics-video-cards";
import VideoCardSkeleton from "@/components/skeletons/video-card-skeleton";
import UploadPatterns from "@/components/videos/upload-patterns";
import { getUploadPatterns, getAllVideosWithStats } from "@/lib/youtube";
import { YouTubeApiError } from "@/lib/errors/youtube-api-error";
import QuotaExceeded from "@/components/errors/quota-exceeded";

const VideosContent = async ({ id }: { id: string }) => {
  let data;

  try {
    data = await getAllVideosWithStats(id);
  } catch (error) {
    if (error instanceof YouTubeApiError && error.reason === "quotaExceeded") {
      return <QuotaExceeded />;
    }

    throw error;
  }

  const { videos, videosWithStatsPromise } = data;

  return (
    <>
      <UploadPatterns patterns={getUploadPatterns(videos)} />

      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 max-w-[85%] md:max-w-[90%] lg:max-w-[95%] mx-auto">
        <ChronologicalVideoCards videos={videos} />
        <Suspense
          fallback={
            <>
              {Array.from({ length: 4 }, (_, index) => (
                <VideoCardSkeleton key={index} />
              ))}
            </>
          }
        >
          <StatisticsVideoCards
            videosWithStatsPromise={videosWithStatsPromise}
          />
        </Suspense>
      </div>
    </>
  );
};

export default VideosContent;
