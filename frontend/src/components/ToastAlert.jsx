export default function ToastAlert({ alert, onClose }) {
  if (!alert) return null;

  const isError = alert.type === 'danger';
  return (
    <div
      className={`alert alert-${alert.type} alert-dismissible fade show d-flex align-items-center shadow-sm`}
      role="alert"
    >
      <i className={`bi ${isError ? 'bi-exclamation-triangle-fill' : 'bi-check-circle-fill'} me-2`}></i>
      <div>{alert.message}</div>
      <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose}></button>
    </div>
  );
}