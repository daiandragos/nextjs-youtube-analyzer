import { Skeleton } from "@/components/ui/skeleton";

export default function UploadPatternsSkeleton() {
  const barHeights = [45, 70, 55, 85, 65, 100, 40];

  return (
    <div className="space-y-4 flex flex-col mt-4">
      <Skeleton className="h-10 w-64 mx-auto" />

      <div className="flex flex-col md:flex-row items-center gap-2 justify-around">
        <div className="flex flex-col items-center gap-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-7 w-72" />
          <Skeleton className="h-7 w-72" />
        </div>

        <div className="aspect-video max-h-50 w-full max-w-150 flex gap-4 px-4">
          {barHeights.map((height, index) => (
            <div
              key={index}
              className="flex flex-1 flex-col items-center justify-end gap-2"
            >
              <div className="flex-1 w-full flex items-end">
                <Skeleton
                  className="w-full rounded-sm"
                  style={{ height: `${height}%` }}
                />
              </div>
              <Skeleton className="h-3 w-6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
