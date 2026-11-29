"use client";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";

export default function VideoFrame({ videoId }: { videoId: string }) {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative aspect-video w-full">
      {loading && (
        <div className="inset-0 absolute flex items-center justify-center">
          <LoaderCircle
            className="animate-spin text-muted-foreground"
            size={60}
          />
        </div>
      )}

      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        allowFullScreen
        onLoad={() => setLoading(false)}
        className={`h-full w-full ${loading ? "invisible" : "visible"}`}
      />
    </div>
  );
}
