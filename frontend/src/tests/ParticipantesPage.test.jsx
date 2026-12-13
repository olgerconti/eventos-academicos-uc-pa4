import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ParticipantesPage from '../pages/ParticipantesPage';
import { participantesService } from '../services/participantesService';

jest.mock('../services/participantesService', () => ({
  participantesService: {
    listar: jest.fn(),
    registrar: jest.fn(),
    actualizar: jest.fn(),
    eliminar: jest.fn()
  }
}));

const MOCK_PARTICIPANTES = [
  {
    id: 1,
    nombre: 'Olger Quispe Díaz',
    correo: 'olger@continental.edu.pe',
    codigo_universitario: 'U63759138',
    rol: 'Estudiante'
  }
];

describe('ParticipantesPage Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('lista participantes y registra uno nuevo', async () => {
    const user = userEvent.setup();
    participantesService.listar.mockResolvedValue(MOCK_PARTICIPANTES);
    participantesService.registrar.mockResolvedValueOnce({ id: 2 });

    render(<ParticipantesPage />);

    expect(await screen.findByText('Olger Quispe Díaz')).toBeInTheDocument();

    const inputs = screen.getAllByRole('textbox');
    await user.type(inputs[0], 'Clara Benavidez');
    await user.type(inputs[1], 'clara@continental.edu.pe');
    await user.type(inputs[2], 'U71753891');
    await user.click(screen.getByRole('button', { name: /Registrar Participante/i }));

    await waitFor(() => {
      expect(participantesService.registrar).toHaveBeenCalled();
    });
  });

  test('edita y elimina un participante existente', async () => {
    const user = userEvent.setup();
    window.confirm = jest.fn(() => true);
    participantesService.listar.mockResolvedValue(MOCK_PARTICIPANTES);
    participantesService.actualizar.mockResolvedValueOnce({ id: 1 });
    participantesService.eliminar.mockResolvedValueOnce();

    render(<ParticipantesPage />);
    expect(await screen.findByText('Olger Quispe Díaz')).toBeInTheDocument();

    // Clic en Editar
    await user.click(screen.getByTitle('Editar'));
    expect(screen.getByText('Editar Participante')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Guardar Cambios/i }));

    await waitFor(() => {
      expect(participantesService.actualizar).toHaveBeenCalledWith(1, expect.any(Object));
    });

    // Clic en Eliminar
    await user.click(screen.getByTitle('Eliminar'));
    await waitFor(() => {
      expect(participantesService.eliminar).toHaveBeenCalledWith(1);
    });
  });

  test('muestra estado vacío cuando no hay participantes', async () => {
    participantesService.listar.mockResolvedValueOnce([]);
    render(<ParticipantesPage />);
    expect(await screen.findByText(/Sin participantes/i)).toBeInTheDocument();
  });
});