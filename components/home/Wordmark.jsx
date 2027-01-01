// Faceted display letters drawn on a 100-unit-high grid.
const N = {
  width: 100,
  d: "M0 100V26L26 0H74L100 26V100H86V42L50 12L14 42V100Z",
};

export const glyphs = {
  R: {
    width: 100,
    d: "M0 100V0H74L100 26V38L84 55L100 73V100H86V80L70 62H14V100ZM14 14V48H66L86 31L66 14Z",
  },
  O: {
    width: 110,
    d: "M26 0H84L110 26V74L84 100H26L0 74V26ZM34 14L12 50L34 86H76L98 50L76 14Z",
  },
  N,
  I: { width: 14, d: "M0 0H14V100H0Z" },
  E: {
    width: 88,
    d: "M88 0H26L0 26V74L26 100H88V86H34L16 57H76V43H16L34 14H88Z",
  },
};

export function Glyph({ letter, className, style }) {
  const { width, d } = glyphs[letter];
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} 100`}
      className={className}
      style={style}
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d={d} />
    </svg>
  );
}

const letters = "RONNIE".split("");

export default function Wordmark() {
  return (
    <div className="wordmark" aria-hidden="true">
      {letters.map((letter, i) => (
        <span key={i} className="wordmark-letter">
          <Glyph
            letter={letter}
            className="wordmark-glyph"
            style={{ animationDelay: `${0.1 + i * 0.07}s` }}
          />
        </span>
      ))}
    </div>
  );
}
