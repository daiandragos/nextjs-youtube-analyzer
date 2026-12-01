import { CircleAlert, Clock } from "lucide-react";

const QuotaExceeded = () => {
  return (
    <div className="mx-auto my-8 max-w-xl rounded-xl border border-red-500/30 bg-red-500/5 p-8 text-center ">
      <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-red-500/10">
        <CircleAlert className="size-8 text-red-500" />
      </div>
      <h2 className="mb-3 text-xl font-semibold text-red-500">
        Daily API Quota Exceeded
      </h2>
      <p className="text-muted-foreground">
        Youtube Analyzer has reached its daily API request limit. Channel
        analytics are no longer available.
      </p>
      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <Clock className="size-4 shrink-0" />
        <span>Please try again after the daily quota resets</span>
      </div>
    </div>
  );
};

export default QuotaExceeded;
