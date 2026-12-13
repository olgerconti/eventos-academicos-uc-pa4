import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  return (
        <nav className="navbar navbar-expand-lg navbar-dark uc-navbar shadow-sm">
         <div className="container">
          <Link className="navbar-brand fw-bold" to="/eventos">
           <i className="bi bi-mortarboard-fill me-2 text-danger"></i>
          Portal Académico · Eventos UC
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-label="Abrir navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/eventos">
                <i className="bi bi-grid me-1"></i> Eventos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/participantes">
                <i className="bi bi-people me-1"></i> Participantes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/inscripciones">
                <i className="bi bi-card-checklist me-1"></i> Inscripciones
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}