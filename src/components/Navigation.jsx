// Navigation.jsx — Previous / Next controls + slide counter

export default function Navigation({ current, total, onPrev, onNext }) {
  return (
    <div className="nav">
      <button className="nav-btn" onClick={onPrev} disabled={current === 0} aria-label="Previous slide">
        ←
      </button>
      <span className="nav-counter">
        {current + 1} / {total}
      </span>
      <button className="nav-btn" onClick={onNext} disabled={current === total - 1} aria-label="Next slide">
        →
      </button>
    </div>
  );
}
