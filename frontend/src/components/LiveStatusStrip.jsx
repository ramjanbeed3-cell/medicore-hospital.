// The page's signature element: a hospital-monitor-style pulse line where
// each beat is a department, colored by real-time status. It's the one
// place the "live" theme of the whole site gets stated visually.

export default function LiveStatusStrip({ departments }) {
  const width = 1200;
  const height = 90;
  const step = width / (departments.length || 1);

  const color = (d) => (d.is24x7 ? "#4FB8A6" : "#E0A639");

  let path = `M 0 ${height / 2}`;
  departments.forEach((d, i) => {
    const cx = step * i + step / 2;
    path += ` L ${cx - step * 0.28} ${height / 2}`;
    path += ` L ${cx - step * 0.12} ${height * 0.18}`;
    path += ` L ${cx} ${height * 0.85}`;
    path += ` L ${cx + step * 0.12} ${height / 2}`;
  });
  path += ` L ${width} ${height / 2}`;

  return (
    <div className="w-full overflow-hidden rounded-card bg-navy-dark/60 border border-white/10 py-3">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[70px]" preserveAspectRatio="none">
        <path d={path} fill="none" stroke="#2C6A78" strokeWidth="1.5" opacity="0.6" />
        {departments.map((d, i) => {
          const cx = step * i + step / 2;
          return (
            <g key={d.id}>
              <circle cx={cx} cy={height * 0.85} r="4" fill={color(d)} />
              <circle cx={cx} cy={height * 0.85} r="8" fill={color(d)} opacity="0.25" />
            </g>
          );
        })}
      </svg>
      <div className="flex text-[11px] md:text-xs text-white/70 font-mono px-2 -mt-1">
        {departments.map((d) => (
          <div key={d.id} className="flex-1 text-center truncate px-1">
            {d.name}
          </div>
        ))}
      </div>
    </div>
  );
}
