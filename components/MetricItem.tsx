export function MetricItem({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="py-8 px-8 group hover:bg-(--accent) transition-all duration-500 cursor-none">
      <div className="flex justify-between items-end mb-2">
        <span className="mono text-[10px] uppercase tracking-widest opacity-40 group-hover:opacity-100 group-hover:text-white transition-all">
          {label}
        </span>
        <span className="mono text-[10px] text-(--accent) group-hover:text-white font-bold">
          [{unit}]
        </span>
      </div>
      <span className="text-4xl font-extrabold tracking-tighter group-hover:text-white transition-all">
        {value}
      </span>
    </div>
  );
}
