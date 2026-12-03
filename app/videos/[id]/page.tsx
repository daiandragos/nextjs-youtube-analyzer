import { Suspense } from "react";
import VideosContent from "@/components/videos/videos-content";
import VideosPageSkeleton from "@/components/skeletons/videos-page-skeleton";

const Videos = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  return (
    <Suspense fallback={<VideosPageSkeleton />}>
      <VideosContent id={id} />
    </Suspense>
  );
};

export default Videos;
