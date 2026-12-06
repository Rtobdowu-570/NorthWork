export default function SkeletonCard() {
  return (
    <div className="job-card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton--avatar" />
      <div className="job-card__body">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--text" style={{ width: "30%" }} />
        <div className="skeleton skeleton--text" style={{ width: "70%" }} />
        <div className="tags">
          <div className="skeleton skeleton--tag" />
          <div className="skeleton skeleton--tag" />
          <div className="skeleton skeleton--tag" />
        </div>
      </div>
    </div>
  );
}
