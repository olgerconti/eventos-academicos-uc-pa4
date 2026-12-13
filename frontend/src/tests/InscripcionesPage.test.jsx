import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import InscripcionesPage from '../pages/InscripcionesPage';
import { eventosService } from '../services/eventosService';
import { participantesService } from '../services/participantesService';
import { inscripcionesService } from '../services/inscripcionesService';

jest.mock('../services/eventosService', () => ({
  eventosService: { listar: jest.fn() }
}));
jest.mock('../services/participantesService', () => ({
  participantesService: { listar: jest.fn() }
}));
jest.mock('../services/inscripcionesService', () => ({
  inscripcionesService: {
    listarPorEvento: jest.fn(),
    inscribir: jest.fn(),
    anular: jest.fn()
  }
}));

describe('InscripcionesPage Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('carga inscritos, inscribe un participante y anula una inscripción', async () => {
    const user = userEvent.setup();
    window.confirm = jest.fn(() => true);

    eventosService.listar.mockResolvedValue([
      { id: 1, titulo: 'Conferencia React', fecha: '2026-12-20' }
    ]);
    participantesService.listar.mockResolvedValue([
      { id: 1, codigo_universitario: 'U63759138', nombre: 'Olger Quispe Díaz', rol: 'Estudiante' }
    ]);
    inscripcionesService.listarPorEvento.mockResolvedValue([
      { inscripcion_id: 10, codigo_universitario: 'U63759138', nombre: 'Olger Quispe Díaz', correo: 'olger@continental.edu.pe', rol: 'Estudiante' }
    ]);
    inscripcionesService.inscribir.mockResolvedValueOnce({ id: 11 });
    inscripcionesService.anular.mockResolvedValueOnce();

    render(
      <MemoryRouter>
        <InscripcionesPage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Olger Quispe Díaz')).toBeInTheDocument();

    // Seleccionar participante e inscribir
    const selects = screen.getAllByRole('combobox');
    await user.selectOptions(selects[1], '1');
    await user.click(screen.getByRole('button', { name: /Inscribir/i }));

    await waitFor(() => {
      expect(inscripcionesService.inscribir).toHaveBeenCalledWith(1, 1);
    });

    // Anular inscripción
    await user.click(screen.getByRole('button', { name: /Anular/i }));
    await waitFor(() => {
      expect(inscripcionesService.anular).toHaveBeenCalledWith(10);
    });
  });
});