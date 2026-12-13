export default function EmptyState({ icon = 'bi-inbox', title, subtitle }) {
  return (
    <div className="text-center py-5 px-3 bg-white rounded border">
      <i className={`bi ${icon} display-4 text-secondary`}></i>
      <h5 className="mt-3 mb-1">{title}</h5>
      {subtitle && <p className="text-muted mb-0">{subtitle}</p>}
    </div>
  );
}