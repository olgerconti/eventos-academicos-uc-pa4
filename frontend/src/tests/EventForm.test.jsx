import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventForm from '../components/EventForm';

describe('EventForm Component', () => {
  test('mantiene deshabilitado el botón Guardar si faltan campos obligatorios (Prevención de errores)', () => {
    render(<EventForm onSubmit={jest.fn()} onCancel={jest.fn()} submitting={false} />);
    const submitBtn = screen.getByRole('button', { name: /Guardar Evento/i });
    expect(submitBtn).toBeDisabled();
  });

  test('habilita el botón y envía los datos correctos al completar el formulario', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(<EventForm onSubmit={handleSubmit} onCancel={jest.fn()} submitting={false} />);

    await user.type(screen.getByLabelText(/Título del Evento/i), 'Taller de Docker');
    await user.selectOptions(screen.getByLabelText(/Tipo/i), 'Taller');
    await user.type(screen.getByLabelText(/Fecha/i), '2026-12-25');
    await user.type(screen.getByLabelText(/Lugar/i), 'Lab 401');
    await user.type(screen.getByLabelText(/Ponente/i), 'Ing. Olger Quispe');

    const submitBtn = screen.getByRole('button', { name: /Guardar Evento/i });
    expect(submitBtn).toBeEnabled();

    await user.click(submitBtn);
    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        titulo: 'Taller de Docker',
        tipo: 'Taller',
        fecha: '2026-12-25',
        lugar: 'Lab 401',
        ponente: 'Ing. Olger Quispe',
        cupo: 50
      })
    );
  });

  test('ejecuta onCancel al hacer clic en Cancelar (Control y Libertad)', async () => {
    const user = userEvent.setup();
    const handleCancel = jest.fn();

    render(<EventForm onSubmit={jest.fn()} onCancel={handleCancel} submitting={false} />);
    await user.click(screen.getByRole('button', { name: /Cancelar/i }));
    expect(handleCancel).toHaveBeenCalledTimes(1);
  });
});