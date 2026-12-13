export default function Loader({ text = 'Cargando información...' }) {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border text-primary" aria-hidden="true"></div>
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
}