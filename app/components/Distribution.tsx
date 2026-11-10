import type { Stats } from "@/lib/ratings";

export default function Distribution({
  distribution,
}: {
  distribution: Stats["distribution"];
}) {
  return (
    <div className="space-y-1.5">
      {distribution.map((d) => (
        <div key={d.rating} className="flex items-center gap-3">
          <span className="w-6 text-right font-bold">{d.rating}</span>
          <div className="h-6 flex-1 overflow-hidden rounded bg-neutral-800">
            {/* width depends on data, so it stays an inline style */}
            <div
              className="h-full bg-gold transition-all duration-500"
              style={{ width: `${d.percent}%` }}
            />
          </div>
          <span className="w-28 text-sm text-neutral-400">
            {d.percent.toFixed(1)}% ({d.count})
          </span>
        </div>
      ))}
    </div>
  );
}
