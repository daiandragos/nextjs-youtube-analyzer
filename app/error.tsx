"use client";
import { CircleAlert } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto my-8 max-w-xl rounded-xl border border-red-500/30 bg-red-500/5 p-8 text-center">
      <CircleAlert className="mx-auto mb-4 size-10 text-red-500" />

      <h2 className="mb-3 text-xl font-semibold text-red-500">
        Something went wrong
      </h2>

      <p className="text-muted-foreground">
        An unexpected error occurred. Please try again.
      </p>
      <button
        onClick={reset}
        className="mt-6 rounded-lg bg-red-600 px-6 py-2 text-white transition-colors hover:bg-red-700"
      >
        Try again
      </button>
    </div>
  );
}
