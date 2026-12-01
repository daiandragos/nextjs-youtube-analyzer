import { SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto my-8 max-w-xl rounded-xl border border-amber-500/30 bg-amber-500/5 p-8 text-center">
      <SearchX className="mx-auto mb-4 size-10 text-amber-500" />

      <h2 className="mb-3 text-xl font-semibold text-amber-500">
        Page not found
      </h2>

      <p className="text-muted-foreground">
        The requested resource could not be found. It may have been removed or
        may not exist.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-purple-900 px-6 py-3 text-white transition-colors hover:bg-purple-600"
      >
        Back to homepage
      </Link>
    </div>
  );
}
