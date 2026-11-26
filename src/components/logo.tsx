/** The Council mark: a ring of seats around a table, one in gold - you, the
 * asker. Seats and ring take the surrounding text color (currentColor), so
 * put a text-color class on it. `accent` colors the gold seat; it accepts a
 * CSS variable, e.g. accent="var(--color-brass)" on a light background. */
export function Logo({
  size = 32,
  className = "",
  accent = "#E3B964",
  title,
}: {
  size?: number;
  className?: string;
  accent?: string;
  title?: string;
}) {
  const seats: [number, number][] = [
    [76, 35],
    [76, 65],
    [50, 80],
    [24, 65],
    [24, 35],
  ];
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" />
      <circle cx="50" cy="20" r="7.5" style={{ fill: accent }} />
      {seats.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="currentColor" />
      ))}
    </svg>
  );
}