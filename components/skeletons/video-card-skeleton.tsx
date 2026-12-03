import { Skeleton } from "@/components/ui/skeleton";

export default function VideoCardSkeleton() {
  return (
    <div className="border border-gray-400 rounded-lg p-4 flex flex-col items-center">
      <Skeleton className="h-9 w-48" />
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="flex flex-col items-center gap-2 mt-2 w-full">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
      </div>
    </div>
  );
}
