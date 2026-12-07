/**
 * Фон: нотный стан — пять линий, которые плавно текут, как шлейф аромата.
 * Период волны 1440 по оси X, поэтому сдвиг на -1440 зацикливается без шва.
 */
const WAVE =
  "M0 200 C240 100 480 100 720 200 S1200 300 1440 200 S1920 100 2160 200 S2640 300 2880 200";

const LINES = [-36, -18, 0, 18, 36];

export function StaffBackground() {
  return (
    <div className="staff-bg" aria-hidden="true">
      <svg viewBox="0 0 1440 400" preserveAspectRatio="none" width="100%" height="100%">
        <g className="staff-wave">
          {LINES.map((dy) => (
            <path
              key={dy}
              d={WAVE}
              transform={`translate(0 ${dy})`}
              fill="none"
              stroke={dy === 0 ? "var(--accent)" : "var(--ink)"}
              strokeOpacity={dy === 0 ? 0.22 : 0.1}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
