type EcgProps = {
  className?: string;
  color?: string;
  strokeWidth?: number;
  animate?: boolean;
  repeats?: number;
};

// A single PQRST complex, repeated end-to-end into one continuous path.
// This is the site's recurring signature motif — used as a hero underline,
// a section divider, and a quiet background rhythm — instead of a literal
// heart icon.
type Point = [number, number];

const BEAT: Point[] = [
  [0, 40],
  [22, 40],
  [28, 34],
  [34, 40],
  [40, 40],
  [46, 12],
  [52, 62],
  [58, 40],
  [66, 40],
  [72, 30],
  [80, 44],
  [86, 40],
  [100, 40],
];

function buildPath(repeats: number) {
  let d = "";
  for (let i = 0; i < repeats; i++) {
    const offset = i * 100;
    BEAT.forEach(([x, y], idx) => {
      const cmd = i === 0 && idx === 0 ? "M" : "L";
      d += `${cmd}${(x + offset).toFixed(1)},${y} `;
    });
  }
  return d.trim();
}

export default function Ecg({
  className,
  color = "var(--crimson)",
  strokeWidth = 2,
  animate = false,
  repeats = 6,
}: EcgProps) {
  const width = repeats * 100;
  const d = buildPath(repeats);
  const length = repeats * 620;

  return (
    <svg
      viewBox={`0 0 ${width} 80`}
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g
        className={animate ? "ecg-draw" : undefined}
        style={animate ? ({ ["--ecg-length" as string]: length } as React.CSSProperties) : undefined}
      >
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
