import VideoCardSkeleton from "./video-card-skeleton";
import UploadPatternsSkeleton from "./upload-patterns-skeleton";

export default function VideosPageSkeleton() {
  return (
    <>
      <UploadPatternsSkeleton />
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 max-w-[85%] md:max-w-[90%] lg:max-w-[95%] mx-auto">
        {Array.from({ length: 6 }, (_, index) => (
          <VideoCardSkeleton key={index} />
        ))}
      </div>
    </>
  );
}
