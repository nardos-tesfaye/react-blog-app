export default function StatusMessage({ variant = "info", title, message }) {
  const role = variant === "error" ? "alert" : "status";

  return (
    <div className={`status-box status-${variant}`} role={role}>
      {title && <h2 className="status-title">{title}</h2>}
      {message && <p className="status-message">{message}</p>}
    </div>
  );
}
