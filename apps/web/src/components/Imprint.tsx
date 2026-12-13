/** A decorative contour print derived from a public identifier, never trace content. */
export function Imprint({ seed }: { seed: string }) {
  const n = Array.from(seed).reduce(
    (sum, c) => (sum * 31 + c.charCodeAt(0)) % 997,
    0,
  );
  const curves = Array.from({ length: 23 }, (_, row) => {
    const points = Array.from({ length: 61 }, (_, column) => {
      const x = column * 7.5,
        t = (column - 30) / 13,
        z = (row - 13) / 9;
      const r = t * t + z * z;
      const wave =
        Math.cos(t * ((n % 5) + 1) + z * 2) * 18 + Math.sin(z * 3 + t * 2) * 11;
      const height = (55 + wave) * Math.exp(-r * 0.64);
      return (
        x +
        "," +
        (
          65 +
          row * 2.7 -
          height -
          12 * Math.sin(column / 15 + n) * Math.cos(row / 12)
        ).toFixed(1)
      );
    });
    return "M" + points.join(" L");
  });
  return (
    <svg
      className="imprint"
      viewBox="0 0 450 140"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      {curves.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.36 + i / 50}
          strokeWidth=".95"
        />
      ))}
    </svg>
  );
}
