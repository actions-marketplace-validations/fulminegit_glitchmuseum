/** Decorative line work, deliberately separate from measured session data. */
const glyphs = {
  monitor: "M5 78H95L110 48L128 106L148 16L169 125L188 67L204 78H301",
  compare:
    "M10 72H80C120 72 112 28 152 28H295M80 72C120 72 112 116 152 116H295",
  studio: "M20 70L82 26L144 70L82 114ZM144 70L206 26L268 70L206 114Z",
  lab: "M12 72C88 -72 206 216 284 72C206 -72 88 216 12 72Z",
  archive: "M55 68L150 21L245 68L150 115Z",
  community:
    "M12 42H86C113 42 117 74 144 74H289M12 106H86C113 106 117 74 144 74",
};
export function Instrument({ kind }: { kind: keyof typeof glyphs }) {
  return (
    <svg
      className={"instrument " + kind}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 310 165"
      fill="none"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={glyphs[kind]}
          transform={"translate(" + i + " " + i * 2.35 + ")"}
          stroke="currentColor"
          opacity={1 - i * 0.074}
          strokeWidth="1.25"
        />
      ))}
    </svg>
  );
}
