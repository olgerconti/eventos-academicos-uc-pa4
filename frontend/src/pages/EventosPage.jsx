import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { eventosService } from '../services/eventosService';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ToastAlert from '../components/ToastAlert';

export default function EventosPage() {
  const [eventos, setEventos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);

  const cargarEventos = async (filtro = '') => {
    try {
      setLoading(true);
      const data = await eventosService.listar(filtro);
      setEventos(data);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarEventos();
  }, []);

  const handleEliminar = async (evento) => {
    if (!window.confirm(`¿Deseas eliminar el evento "${evento.titulo}"?`)) return;
    try {
      await eventosService.eliminar(evento.id);
      setAlert({ type: 'success', message: 'Evento eliminado correctamente.' });
      cargarEventos(busqueda);
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    }
  };

  const badgeColor = (tipo) => {
    if (tipo === 'Taller') return 'bg-success';
    if (tipo === 'Seminario') return 'bg-warning text-dark';
    return 'bg-primary';
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold mb-0">Eventos Académicos</h2>
          <p className="text-muted mb-0">Conferencias, talleres y seminarios universitarios</p>
        </div>
        <Link to="/eventos/nuevo" className="btn btn-primary">
          <i className="bi bi-plus-circle me-1"></i> Nuevo Evento
        </Link>
      </div>

      <ToastAlert alert={alert} onClose={() => setAlert(null)} />

      <div className="mb-4">
        <SearchBar
          value={busqueda}
          onChange={setBusqueda}
          onSearch={(texto) => cargarEventos(texto)}
          onClear={() => {
            setBusqueda('');
            cargarEventos('');
          }}
        />
      </div>

      {loading ? (
        <Loader text="Cargando eventos..." />
      ) : eventos.length === 0 ? (
        <EmptyState
          icon="bi-calendar-x"
          title="No se encontraron eventos"
          subtitle="Prueba con otro término de búsqueda o registra un nuevo evento."
        />
      ) : (
        <div className="row g-4">
          {eventos.map((ev) => (
            <div className="col-md-6 col-lg-4" key={ev.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className={`badge ${badgeColor(ev.tipo)}`}>{ev.tipo}</span>
                    <small className="text-muted">
                      <i className="bi bi-people-fill me-1"></i>
                      {ev.total_inscritos || 0} / {ev.cupo}
                    </small>
                  </div>
                  <h5 className="card-title fw-bold">{ev.titulo}</h5>
                  <p className="card-text text-muted small flex-grow-1">{ev.descripcion || 'Sin descripción.'}</p>
                  <ul className="list-unstyled small mb-3">
                    <li><i className="bi bi-calendar3 me-2 text-primary"></i>{String(ev.fecha).slice(0, 10)}</li>
                    <li><i className="bi bi-geo-alt me-2 text-primary"></i>{ev.lugar}</li>
                    <li><i className="bi bi-person-badge me-2 text-primary"></i>{ev.ponente}</li>
                  </ul>
                  <div className="d-flex gap-2 mt-auto">
                    <Link to={`/inscripciones?evento=${ev.id}`} className="btn btn-sm btn-outline-info flex-fill">
                      <i className="bi bi-list-check me-1"></i> Inscritos
                    </Link>
                    <Link to={`/eventos/editar/${ev.id}`} className="btn btn-sm btn-outline-primary">
                      <i className="bi bi-pencil"></i>
                    </Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleEliminar(ev)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}