import { useState, useEffect } from 'react';

const INITIAL_STATE = {
  titulo: '',
  tipo: 'Conferencia',
  fecha: '',
  lugar: '',
  ponente: '',
  descripcion: '',
  cupo: 50
};

export default function EventForm({ initialData, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(INITIAL_STATE);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...INITIAL_STATE,
        ...initialData,
        fecha: initialData.fecha ? String(initialData.fecha).slice(0, 10) : ''
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Prevención de errores: deshabilitar envío si faltan obligatorios
  const isValid =
    form.titulo.trim() !== '' &&
    form.fecha.trim() !== '' &&
    form.lugar.trim() !== '' &&
    form.ponente.trim() !== '' &&
    Number(form.cupo) > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({ ...form, cupo: Number(form.cupo) });
  };

  return (
    <form onSubmit={handleSubmit} className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="row g-3">
          <div className="col-md-8">
            <label htmlFor="titulo" className="form-label fw-semibold">Título del Evento *</label>
            <input
              id="titulo"
              name="titulo"
              type="text"
              className="form-control"
              value={form.titulo}
              onChange={handleChange}
              placeholder="Ej. Taller de React Avanzado"
              required
            />
          </div>
          <div className="col-md-4">
            <label htmlFor="tipo" className="form-label fw-semibold">Tipo *</label>
            <select id="tipo" name="tipo" className="form-select" value={form.tipo} onChange={handleChange}>
              <option value="Conferencia">Conferencia</option>
              <option value="Taller">Taller</option>
              <option value="Seminario">Seminario</option>
            </select>
          </div>
          <div className="col-md-4">
            <label htmlFor="fecha" className="form-label fw-semibold">Fecha *</label>
            <input
              id="fecha"
              name="fecha"
              type="date"
              className="form-control"
              value={form.fecha}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-5">
            <label htmlFor="lugar" className="form-label fw-semibold">Lugar / Enlace *</label>
            <input
              id="lugar"
              name="lugar"
              type="text"
              className="form-control"
              value={form.lugar}
              onChange={handleChange}
              placeholder="Ej. Auditorio Principal"
              required
            />
          </div>
          <div className="col-md-3">
            <label htmlFor="cupo" className="form-label fw-semibold">Cupo Máximo *</label>
            <input
              id="cupo"
              name="cupo"
              type="number"
              min="1"
              className="form-control"
              value={form.cupo}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-12">
            <label htmlFor="ponente" className="form-label fw-semibold">Ponente *</label>
            <input
              id="ponente"
              name="ponente"
              type="text"
              className="form-control"
              value={form.ponente}
              onChange={handleChange}
              placeholder="Ej. Ing. Carlos Mendoza"
              required
            />
          </div>
          <div className="col-12">
            <label htmlFor="descripcion" className="form-label fw-semibold">Descripción</label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows="3"
              className="form-control"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Resumen del evento académico..."
            ></textarea>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2 mt-4">
          <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" disabled={!isValid || submitting}>
            {submitting ? 'Guardando...' : 'Guardar Evento'}
          </button>
        </div>
      </div>
    </form>
  );
}