import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { eventosService } from '../services/eventosService';
import EventForm from '../components/EventForm';
import Loader from '../components/Loader';
import ToastAlert from '../components/ToastAlert';

export default function EventoFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (!isEdit) return;
    const cargar = async () => {
      try {
        const data = await eventosService.obtenerPorId(id);
        setInitialData(data);
      } catch (err) {
        setAlert({ type: 'danger', message: err.message });
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, [id, isEdit]);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      if (isEdit) {
        await eventosService.actualizar(id, formData);
      } else {
        await eventosService.crear(formData);
      }
      navigate('/eventos');
    } catch (err) {
      setAlert({ type: 'danger', message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto" style={{ maxWidth: '800px' }}>
      <h2 className="fw-bold mb-3">{isEdit ? 'Editar Evento Académico' : 'Registrar Nuevo Evento'}</h2>
      <ToastAlert alert={alert} onClose={() => setAlert(null)} />
      {loading ? (
        <Loader text="Cargando datos del evento..." />
      ) : (
        <EventForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={() => navigate('/eventos')}
          submitting={submitting}
        />
      )}
    </div>
  );
}