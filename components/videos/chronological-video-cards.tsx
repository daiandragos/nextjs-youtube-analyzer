import VideoCard from "./video-card";
import { Video } from "@/types/video";
import { getOldestVideo, getNewestVideo } from "@/lib/youtube";

export default function ChronologicalVideoCards({
  videos,
}: {
  videos: Video[];
}) {
  const oldestVideo = getOldestVideo(videos);
  const newestVideo = getNewestVideo(videos);

  return (
    <>
      <VideoCard
        title="Newest"
        videoTitle={newestVideo?.snippet.title}
        videoId={newestVideo?.contentDetails.videoId}
      />
      <VideoCard
        title="Oldest"
        videoTitle={oldestVideo?.snippet.title}
        videoId={oldestVideo?.contentDetails.videoId}
      />
    </>
  );
}
