import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/Navbar';

describe('Navbar Component', () => {
  test('renderiza el título de la plataforma y los enlaces principales', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText(/Eventos UC/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Eventos$/i })).toHaveAttribute('href', '/eventos');
    expect(screen.getByRole('link', { name: /Participantes/i })).toHaveAttribute('href', '/participantes');
    expect(screen.getByRole('link', { name: /Inscripciones/i })).toHaveAttribute('href', '/inscripciones');
  });
});