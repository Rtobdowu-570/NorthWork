export default function EmptyState({ icon: Icon, title, message, actionLabel, onAction }) {
  return (
    <div className="state">
      {Icon && (
        <div className="state__icon" aria-hidden="true">
          <Icon size={26} />
        </div>
      )}
      <h2 className="state__title">{title}</h2>
      <p className="state__text">{message}</p>
      {actionLabel && onAction && (
        <button className="btn btn--primary btn--lg" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
