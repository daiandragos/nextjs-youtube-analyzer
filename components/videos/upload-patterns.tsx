import UploadsChart from "./upload-chart";

const UploadPatterns = ({ patterns }: { patterns: number[] }) => {
  const chartData = patterns.map((value, index) => {
    const daysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    return { day: daysOfWeek[index], value };
  });

  const totalUploads = chartData.reduce(
    (sum, current) => sum + current.value,
    0,
  );
  const maxUploads = chartData.reduce(
    (max, current) => (current.value > max ? current.value : max),
    0,
  );
  const leastUploads = chartData.reduce(
    (min, current) => (current.value < min ? current.value : min),
    Infinity,
  );

  const leastUploadsDay = chartData.find((d) => d.value === leastUploads)?.day;

  const mostUploadsDay = chartData.find((d) => d.value === maxUploads)?.day;

  return (
    <div className="space-y-4 flex flex-col mt-4">
      <h2 className="text-4xl font-bold text-center">Upload Patterns</h2>
      <div className="flex flex-col md:flex-row items-center gap-2 justify-around">
        <div className="text-center text-xl gap-2">
          <div>
            Total Videos: <span className="font-bold">{totalUploads}</span>
          </div>
          <div className="text-center  text-xl">
            Most videos uploaded on{" "}
            <span className="font-bold">{mostUploadsDay}s</span>({maxUploads}{" "}
            uploads)
          </div>
          <div className="text-center  text-xl">
            Least videos uploaded on{" "}
            <span className="font-bold">{leastUploadsDay}s</span>({leastUploads}{" "}
            uploads)
          </div>
        </div>
        <UploadsChart chartData={chartData} />
      </div>
    </div>
  );
};

export default UploadPatterns;
