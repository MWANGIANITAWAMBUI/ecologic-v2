// ============================================================
// StarRating.jsx — Displays 1–3 stars (filled or empty)
// ============================================================

export default function StarRating({ filled = 0, total = 3, size = 20 }) {
  return (
    <div className="stars" role="img" aria-label={`${filled} out of ${total} stars`}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`star ${i < filled ? 'filled' : 'empty'}`}
          style={{ fontSize: size }}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}
