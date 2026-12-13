import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { eventosService } from '../services/eventosService';
import { participantesService } from '../services/participantesService';
import { inscripcionesService } from '../services/inscripcionesService';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ToastAlert from '../components/ToastAlert';

export default function InscripcionesPage() {
  const [searchParams] = useSearchParams();
  const [eventos, setEventos] = useState([]);
  const [participantes, setParticipantes] = useState([]);
  const [eventoSeleccionado, setEventoSeleccionado] = useState(searchParams.get('evento') || '');
  const [participanteSeleccionado, setParticipanteSeleccionado] = useState('');
  const [inscritos, setInscritos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingInscritos, setLoadingInscritos] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const cargarInicial = async () => {
      try {
        const [evData, partData] = await Promise.all([
          eventosService.listar(),
          participantesService.listar()
        ]);
        setEventos(evData);
        setParticipantes(partData);
        if (!eventoSeleccionado && evData.length > 0) {
          setEventoSeleccionado(String(evData[0].id));
        }
      } catch (err) {
        setAlert({ type: 'danger', message: err.message });
      } finally {
        setLoading(false);
      }
    };
    cargarInicial();
  }, []);

  const cargarInscritos = async (eventoId) => {
    if (!eventoId) return;
    try {
      setLoadingInscritos(true);
      const data = await inscripcionesService.listarPorEvento(eventoId);
      setInscritos(data);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    } finally {
      setLoadingInscritos(false);
    }
  };

  useEffect(() => {
    if (eventoSeleccionado) cargarInscritos(eventoSeleccionado);
  }, [eventoSeleccionado]);

  const handleInscribir = async (e) => {
    e.preventDefault();
    if (!eventoSeleccionado || !participanteSeleccionado) return;
    try {
      await inscripcionesService.inscribir(Number(eventoSeleccionado), Number(participanteSeleccionado));
      setAlert({ type: 'success', message: 'Participante inscrito correctamente.' });
      setParticipanteSeleccionado('');
      cargarInscritos(eventoSeleccionado);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    }
  };

  const handleAnular = async (inscripcionId) => {
    if (!window.confirm('¿Deseas anular esta inscripción?')) return;
    try {
      await inscripcionesService.anular(inscripcionId);
      setAlert({ type: 'success', message: 'Inscripción anulada.' });
      cargarInscritos(eventoSeleccionado);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    }
  };

  if (loading) return <Loader text="Cargando módulo de inscripciones..." />;

  return (
    <div>
      <h2 className="fw-bold mb-3">Gestión de Inscripciones</h2>
      <ToastAlert alert={alert} onClose={() => setAlert(null)} />

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-4">
          <form className="row g-3 align-items-end" onSubmit={handleInscribir}>
            <div className="col-md-5">
              <label className="form-label fw-semibold">Evento Académico</label>
              <select
                className="form-select"
                value={eventoSeleccionado}
                onChange={(e) => setEventoSeleccionado(e.target.value)}
              >
                <option value="">-- Selecciona un evento --</option>
                {eventos.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.titulo} ({String(ev.fecha).slice(0, 10)})
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-5">
              <label className="form-label fw-semibold">Participante a Inscribir</label>
              <select
                className="form-select"
                value={participanteSeleccionado}
                onChange={(e) => setParticipanteSeleccionado(e.target.value)}
              >
                <option value="">-- Selecciona un participante --</option>
                {participantes.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.codigo_universitario} - {p.nombre} ({p.rol})
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={!eventoSeleccionado || !participanteSeleccionado}
              >
                <i className="bi bi-person-plus me-1"></i> Inscribir
              </button>
            </div>
          </form>
        </div>
      </div>

      <h4 className="fw-bold mb-3">Participantes Inscritos ({inscritos.length})</h4>
      {loadingInscritos ? (
        <Loader text="Consultando inscritos..." />
      ) : inscritos.length === 0 ? (
        <EmptyState
          icon="bi-person-x"
          title="No hay participantes inscritos"
          subtitle="Selecciona un participante arriba para inscribirlo en este evento."
        />
      ) : (
        <div className="table-responsive bg-white rounded shadow-sm">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th className="text-end">Acción</th>
              </tr>
            </thead>
            <tbody>
              {inscritos.map((ins) => (
                <tr key={ins.inscripcion_id}>
                  <td className="fw-semibold">{ins.codigo_universitario}</td>
                  <td>{ins.nombre}</td>
                  <td>{ins.correo}</td>
                  <td><span className="badge bg-secondary">{ins.rol}</span></td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleAnular(ins.inscripcion_id)}
                    >
                      Anular
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}