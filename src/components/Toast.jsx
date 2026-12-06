import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";

const ICONS = {
  success: CircleCheck,
  error: CircleAlert,
  info: Info,
};

export default function Toast({ message, type = "success", duration = 3000, onClose }) {
  const [hiddenMessage, setHiddenMessage] = useState(null);
  const visible = Boolean(message) && hiddenMessage !== message;

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!visible || !duration) return;
    const timer = setTimeout(() => {
      setHiddenMessage(message);
      onCloseRef.current?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [visible, message, duration]);

  if (!visible) return null;

  const close = () => {
    setHiddenMessage(message);
    onCloseRef.current?.();
  };

  const Icon = ICONS[type] ?? Info;
  const isError = type === "error";

  return (
    <div
      className={`toast toast--${type}`}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
    >
      <Icon className="icon" aria-hidden="true" />
      <p className="toast__message">{message}</p>
      <button
        className="toast__close"
        type="button"
        aria-label="Dismiss notification"
        onClick={close}
      >
        <X className="icon" aria-hidden="true" />
      </button>
    </div>
  );
}
