import { AlertCircle, RotateCw } from "lucide-react";

export default function ErrorState({
  title = "Couldn't load jobs",
  message = "Check your connection and try again.",
  onRetry,
}) {
  return (
    <div className="state state--error" role="alert">
      <div className="state__icon" aria-hidden="true">
        <AlertCircle size={26} />
      </div>
      <h2 className="state__title">{title}</h2>
      <p className="state__text">{message}</p>
      {onRetry && (
        <button className="btn btn--outline btn--lg" type="button" onClick={onRetry}>
          <RotateCw size={16} aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  );
}
