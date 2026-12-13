import { useEffect, useState } from 'react';
import { participantesService } from '../services/participantesService';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ToastAlert from '../components/ToastAlert';

const INITIAL_FORM = { nombre: '', correo: '', codigo_universitario: '', rol: 'Estudiante' };

export default function ParticipantesPage() {
  const [participantes, setParticipantes] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState(null);

  const cargar = async () => {
    try {
      setLoading(true);
      const data = await participantesService.listar();
      setParticipantes(data);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const isValid =
    form.nombre.trim() !== '' &&
    form.correo.trim() !== '' &&
    form.codigo_universitario.trim() !== '';

  const handleEditar = (p) => {
    setEditId(p.id);
    setForm({
      nombre: p.nombre,
      correo: p.correo,
      codigo_universitario: p.codigo_universitario,
      rol: p.rol
    });
  };

  const handleCancelarEdicion = () => {
    setEditId(null);
    setForm(INITIAL_FORM);
  };

  const handleEliminar = async (p) => {
    if (!window.confirm(`¿Deseas eliminar a "${p.nombre}"?`)) return;
    try {
      await participantesService.eliminar(p.id);
      if (editId === p.id) handleCancelarEdicion();
      setAlert({ type: 'success', message: 'Participante eliminado.' });
      cargar();
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    try {
      setSaving(true);
      if (editId) {
        await participantesService.actualizar(editId, form);
        setAlert({ type: 'success', message: 'Participante actualizado correctamente.' });
      } else {
        await participantesService.registrar(form);
        setAlert({ type: 'success', message: 'Participante registrado exitosamente.' });
      }
      handleCancelarEdicion();
      cargar();
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="row g-4">
      <div className="col-lg-4">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h4 className="fw-bold mb-3">
              {editId ? 'Editar Participante' : 'Registrar Participante'}
            </h4>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Nombre Completo *</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Correo Institucional *</label>
                <input
                  type="email"
                  className="form-control"
                  value={form.correo}
                  onChange={(e) => setForm({ ...form, correo: e.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Código Universitario *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. U20261234"
                  value={form.codigo_universitario}
                  onChange={(e) => setForm({ ...form, codigo_universitario: e.target.value })}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Rol</label>
                <select
                  className="form-select"
                  value={form.rol}
                  onChange={(e) => setForm({ ...form, rol: e.target.value })}
                >
                  <option value="Estudiante">Estudiante</option>
                  <option value="Docente">Docente</option>
                </select>
              </div>
              <div className="d-grid gap-2">
                <button type="submit" className="btn btn-primary" disabled={!isValid || saving}>
                  {saving ? 'Guardando...' : editId ? 'Guardar Cambios' : 'Registrar Participante'}
                </button>
                {editId && (
                  <button type="button" className="btn btn-outline-secondary" onClick={handleCancelarEdicion}>
                    Cancelar Edición
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="col-lg-8">
        <h2 className="fw-bold mb-3">Directorio de Participantes</h2>
        <ToastAlert alert={alert} onClose={() => setAlert(null)} />
        {loading ? (
          <Loader text="Cargando participantes..." />
        ) : participantes.length === 0 ? (
          <EmptyState icon="bi-people" title="Sin participantes" subtitle="Registra el primero en el formulario." />
        ) : (
          <div className="table-responsive bg-white rounded shadow-sm">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th className="text-end">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {participantes.map((p) => (
                  <tr key={p.id}>
                    <td className="fw-semibold">{p.codigo_universitario}</td>
                    <td>{p.nombre}</td>
                    <td>{p.correo}</td>
                    <td>
                      <span className={`badge ${p.rol === 'Docente' ? 'bg-dark' : 'bg-info text-dark'}`}>
                        {p.rol}
                      </span>
                    </td>
                    <td className="text-end">
                      <button
                        className="btn btn-sm btn-outline-primary me-1"
                        title="Editar"
                        onClick={() => handleEditar(p)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        title="Eliminar"
                        onClick={() => handleEliminar(p)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}