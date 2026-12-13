SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE DATABASE IF NOT EXISTS eventos_uc
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE eventos_uc;

CREATE TABLE IF NOT EXISTS eventos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  tipo ENUM('Conferencia', 'Taller', 'Seminario') NOT NULL DEFAULT 'Conferencia',
  fecha DATE NOT NULL,
  lugar VARCHAR(120) NOT NULL,
  ponente VARCHAR(120) NOT NULL,
  descripcion TEXT,
  cupo INT NOT NULL DEFAULT 50,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_eventos_fecha (fecha),
  INDEX idx_eventos_tipo (tipo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS participantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(120) NOT NULL UNIQUE,
  codigo_universitario VARCHAR(30) NOT NULL UNIQUE,
  rol ENUM('Estudiante', 'Docente') NOT NULL DEFAULT 'Estudiante',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS inscripciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  evento_id INT NOT NULL,
  participante_id INT NOT NULL,
  fecha_inscripcion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_inscripcion (evento_id, participante_id),
  FOREIGN KEY (evento_id) REFERENCES eventos(id) ON DELETE CASCADE,
  FOREIGN KEY (participante_id) REFERENCES participantes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Procedimiento almacenado con validación de cupo y duplicados
DELIMITER //
CREATE PROCEDURE sp_inscribir_participante(
  IN p_evento_id INT,
  IN p_participante_id INT
)
BEGIN
  DECLARE v_cupo INT;
  DECLARE v_inscritos INT;
  DECLARE v_existe_participante INT;

  SELECT cupo INTO v_cupo FROM eventos WHERE id = p_evento_id;
  IF v_cupo IS NULL THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'EVENTO_NO_ENCONTRADO';
  END IF;

  SELECT COUNT(*) INTO v_existe_participante FROM participantes WHERE id = p_participante_id;
  IF v_existe_participante = 0 THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'PARTICIPANTE_NO_ENCONTRADO';
  END IF;

  SELECT COUNT(*) INTO v_inscritos FROM inscripciones WHERE evento_id = p_evento_id;
  IF v_inscritos >= v_cupo THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'CUPO_LLENO';
  END IF;

  INSERT INTO inscripciones (evento_id, participante_id)
  VALUES (p_evento_id, p_participante_id);

  SELECT LAST_INSERT_ID() AS id, p_evento_id AS evento_id, p_participante_id AS participante_id;
END //
DELIMITER ;

-- Datos iniciales
INSERT INTO eventos (titulo, tipo, fecha, lugar, ponente, descripcion, cupo) VALUES
('Arquitectura Moderna con React y Microservicios', 'Conferencia', '2026-12-20', 'Auditorio Principal', 'Ing. Carlos Mendoza', 'Buenas prácticas de integración Frontend-Backend con APIs REST.', 100),
('Taller Práctico de Testing Frontend con Jest', 'Taller', '2026-12-22', 'Laboratorio 302', 'Mg. Ana Torres', 'Pruebas unitarias y de integración con React Testing Library.', 30),
('Seminario de Diseño UX/UI y Heurísticas de Nielsen', 'Seminario', '2026-12-28', 'Sala Virtual Zoom', 'Lic. Lucía Paredes', 'Cómo diseñar interfaces centradas en el usuario.', 80);

INSERT INTO participantes (nombre, correo, codigo_universitario, rol) VALUES
('olger quispe  ', 'olger@continental.edu.pe', 'U20241001', 'Estudiante'),
('dherian villegas', 'villegas@continental.edu.pe', 'U20241002', 'Estudiante'),
('fatima tapia', 'fatima@continental.edu.pe', 'D10045', 'Docente');

INSERT INTO inscripciones (evento_id, participante_id) VALUES
(1, 1),
(1, 2),
(2, 3);