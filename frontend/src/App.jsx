import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import EventosPage from './pages/EventosPage';
import EventoFormPage from './pages/EventoFormPage';
import ParticipantesPage from './pages/ParticipantesPage';
import InscripcionesPage from './pages/InscripcionesPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Navigate to="/eventos" replace />} />
          <Route path="/eventos" element={<EventosPage />} />
          <Route path="/eventos/nuevo" element={<EventoFormPage />} />
          <Route path="/eventos/editar/:id" element={<EventoFormPage />} />
          <Route path="/participantes" element={<ParticipantesPage />} />
          <Route path="/inscripciones" element={<InscripcionesPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}