import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import EventosPage from '../pages/EventosPage';
import { eventosService } from '../services/eventosService';

jest.mock('../services/eventosService', () => ({
  eventosService: {
    listar: jest.fn(),
    eliminar: jest.fn()
  }
}));

const MOCK_EVENTOS = [
  {
    id: 1,
    titulo: 'Conferencia de React',
    tipo: 'Conferencia',
    fecha: '2026-12-20',
    lugar: 'Auditorio Principal',
    ponente: 'Ing. Carlos Mendoza',
    descripcion: 'Integración REST.',
    cupo: 100,
    total_inscritos: 2
  }
];

describe('EventosPage Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('carga y muestra los eventos devueltos por la API (200 OK)', async () => {
    eventosService.listar.mockResolvedValueOnce(MOCK_EVENTOS);

    render(
      <MemoryRouter>
        <EventosPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Cargando eventos/i)).toBeInTheDocument();

    expect(await screen.findByText('Conferencia de React')).toBeInTheDocument();
    expect(screen.getByText(/Auditorio Principal/i)).toBeInTheDocument();
    expect(screen.getByText('2 / 100')).toBeInTheDocument();
  });

  test('muestra el estado vacío (EmptyState) cuando no hay resultados', async () => {
    eventosService.listar.mockResolvedValueOnce([]);

    render(
      <MemoryRouter>
        <EventosPage />
      </MemoryRouter>
    );

    expect(await screen.findByText(/No se encontraron eventos/i)).toBeInTheDocument();
  });

  test('muestra una alerta controlada cuando la API falla o está caída', async () => {
    eventosService.listar.mockRejectedValueOnce(
      new Error('No se pudo conectar con el servidor. Verifica que la API esté activa.')
    );

    render(
      <MemoryRouter>
        <EventosPage />
      </MemoryRouter>
    );

    const alerta = await screen.findByRole('alert');
    expect(alerta).toHaveTextContent(/No se pudo conectar con el servidor/i);
  });

  test('envía el filtro de búsqueda al servicio de eventos', async () => {
    const user = userEvent.setup();
    eventosService.listar.mockResolvedValue(MOCK_EVENTOS);

    render(
      <MemoryRouter>
        <EventosPage />
      </MemoryRouter>
    );

    await screen.findByText('Conferencia de React');
    await user.type(screen.getByLabelText(/Buscar eventos/i), 'Taller');
    await user.click(screen.getByRole('button', { name: /Buscar/i }));

    await waitFor(() => {
      expect(eventosService.listar).toHaveBeenCalledWith('Taller');
    });
  });
  test('elimina un evento cuando el usuario confirma y limpia la búsqueda', async () => {
  const user = userEvent.setup();
  window.confirm = jest.fn(() => true);
  eventosService.listar.mockResolvedValue(MOCK_EVENTOS);
  eventosService.eliminar.mockResolvedValueOnce();

  render(
    <MemoryRouter>
      <EventosPage />
    </MemoryRouter>
  );

  await screen.findByText('Conferencia de React');
  await user.type(screen.getByLabelText(/Buscar eventos/i), 'React');
  await user.click(screen.getByRole('button', { name: /Limpiar/i }));

  const botones = screen.getAllByRole('button');
  const btnEliminar = botones[botones.length - 1];
  await user.click(btnEliminar);

  await waitFor(() => {
    expect(eventosService.eliminar).toHaveBeenCalledWith(1);
  });
});
});