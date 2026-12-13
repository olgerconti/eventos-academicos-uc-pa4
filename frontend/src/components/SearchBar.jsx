export default function SearchBar({ value, onChange, onSearch, onClear }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form className="d-flex gap-2" onSubmit={handleSubmit}>
      <div className="input-group">
        <span className="input-group-text bg-white">
          <i className="bi bi-search text-muted"></i>
        </span>
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por título, tipo, ponente o lugar..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Buscar eventos"
        />
        {value && (
          <button type="button" className="btn btn-outline-secondary" onClick={onClear}>
            Limpiar
          </button>
        )}
      </div>
      <button type="submit" className="btn btn-primary px-4">
        Buscar
      </button>
    </form>
  );
}