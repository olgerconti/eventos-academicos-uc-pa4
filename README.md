# PA4 - Plataforma Web de Gestión de Eventos Académicos Universitarios

Aplicación web **Single Page Application (SPA)** desarrollada con **React 18** para la gestión de conferencias, talleres y seminarios académicos. Incluye una interfaz responsiva con tema oscuro, una API REST desarrollada con Node.js y Express, persistencia en MySQL 8.0, documentación mediante Swagger UI, pruebas automatizadas y despliegue con Docker Compose.

> **Nota:** Este README documenta la configuración y los comandos proporcionados para el proyecto. Los nombres de servicios, scripts y rutas deben coincidir con los archivos reales del repositorio.

- **Autor:** Olger Quispe Díaz
- **Curso:** Desarrollo de Aplicaciones Web — Universidad Continental
- **Evaluación:** PA4
- **Repositorio:** https://github.com/olgerconti/eventos-academicos-uc-pa4

---

## 1. Tecnologías utilizadas

| Capa | Tecnologías |
|---|---|
| Frontend | React 18, Vite, React Router v6, Axios, Bootstrap 5, Bootstrap Icons y CSS personalizado |
| Backend | Node.js 20, Express.js, mysql2/promise, CORS y Swagger UI |
| Base de datos | MySQL 8.0, UTF-8 (`utf8mb4`), índices y procedimientos almacenados |
| Pruebas | Jest, React Testing Library, `@testing-library/user-event`, JSDOM, Babel e Istanbul |
| Infraestructura | Docker, Docker Compose, Git y GitHub |

## 2. Arquitectura del proyecto

El proyecto utiliza una arquitectura de tres servicios independientes, orquestados mediante Docker Compose.

| Servicio | Contenedor | Puerto | Descripción |
|---|---|---:|---|
| Frontend | `eventos_frontend` | `5173` | Aplicación React ejecutada con Vite |
| Backend | `eventos_api` | `3000` | API REST por capas y documentación Swagger |
| Base de datos | `eventos_mysql` | `3306` | MySQL 8.0 y base de datos `eventos_uc` |

### Estructura de carpetas

```text
eventos-uc/
├── docker-compose.yml
├── .gitignore
├── README.md
├── database/
│   └── init.sql
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── config/
│       ├── repositories/
│       ├── services/
│       ├── controllers/
│       ├── routes/
│       ├── middlewares/
│       └── app.js
└── frontend/
    ├── Dockerfile
    ├── .env
    ├── package.json
    ├── vite.config.js
    ├── jest.config.cjs
    ├── babel.config.cjs
    └── src/
        ├── services/
        ├── components/
        ├── pages/
        ├── tests/
        ├── custom.css
        ├── App.jsx
        └── main.jsx
```

**Responsabilidades del backend:**

- `routes/`: define las rutas HTTP de la API.
- `controllers/`: procesa las solicitudes y construye las respuestas.
- `services/`: contiene las reglas de negocio.
- `repositories/`: ejecuta las consultas SQL y llamadas a procedimientos almacenados.
- `middlewares/`: centraliza el tratamiento de errores.
- `config/`: configura la conexión a MySQL y Swagger.

## 3. Funcionalidades principales

### Gestión de eventos
- Registrar, listar, editar y eliminar eventos académicos.
- Buscar eventos por texto.
- Consultar el aforo y la cantidad de inscritos.

### Gestión de participantes
- Registrar estudiantes y docentes.
- Validar los datos requeridos.
- Evitar registros duplicados de correo y código universitario.
- Consultar el directorio de participantes.

### Gestión de inscripciones
- Inscribir participantes en eventos.
- Consultar los participantes inscritos en cada evento.
- Anular inscripciones.
- Validar el cupo máximo y evitar inscripciones duplicadas mediante el procedimiento almacenado `sp_inscribir_participante`.

### Experiencia de usuario y manejo de errores
- Indicadores de carga durante las operaciones.
- Validación de campos obligatorios.
- Acciones para cancelar formularios.
- Confirmación antes de eliminar registros.
- Alertas controladas para errores HTTP y problemas de conexión con la API.

## 4. Requisitos previos

### Opción recomendada: Docker

Instalar y tener en ejecución:

- Docker Desktop.
- Git.

### Ejecución local sin Docker

Se requiere:

- Node.js 20 o superior.
- npm.
- MySQL 8.0.
- Un usuario de MySQL con permisos para crear y modificar la base de datos.

## 5. Cómo ejecutar el proyecto con Docker Compose

Esta es la forma recomendada para que el docente pueda levantar el sistema completo.

### Paso 1. Clonar el repositorio

```bash
git clone https://github.com/olgerconti/eventos-academicos-uc-pa4.git
cd eventos-academicos-uc-pa4
```

### Paso 2. Construir e iniciar los servicios

Desde la carpeta raíz del proyecto, ejecutar:

```bash
docker compose up --build -d
```

Docker Compose construirá las imágenes e iniciará el frontend, el backend y MySQL.

La inicialización de la base de datos dependerá de la configuración de `database/init.sql` en `docker-compose.yml`. Si el script está montado como inicialización de MySQL, se ejecutará cuando se cree por primera vez el volumen de datos.

### Paso 3. Comprobar que los contenedores estén activos

```bash
docker compose ps
```

Para revisar los registros de los servicios:

```bash
docker compose logs -f
```

### Paso 4. Abrir la aplicación

Con los puertos predeterminados configurados:

| Recurso | URL |
|---|---|
| Aplicación web | http://localhost:5173 |
| Documentación Swagger | http://localhost:3000/docs |
| API de eventos | http://localhost:3000/api/eventos |

### Paso 5. Detener el proyecto

```bash
docker compose down
```

Para eliminar también los volúmenes de Docker y reiniciar la base de datos desde cero:

```bash
docker compose down -v
docker compose up --build -d
```

> **Importante:** `docker compose down -v` elimina los volúmenes asociados al proyecto y, por tanto, puede borrar los datos almacenados en MySQL. Utilízalo únicamente si deseas reiniciar la base de datos.

## 6. Ejecución local sin Docker

Si no se utiliza Docker, se deben iniciar MySQL, el backend y el frontend por separado.

### Paso 1. Crear la base de datos

Iniciar el servidor MySQL y ejecutar el script:

```text
database/init.sql
```

Este script debe contener la creación de la base de datos, tablas, índices, procedimiento almacenado y, si corresponde, los datos iniciales.

### Paso 2. Configurar e iniciar el backend

Abrir una terminal:

```bash
cd backend
npm install
```

Configurar las variables de conexión a MySQL de acuerdo con la implementación del proyecto. Como referencia:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=eventos_uc
```

Iniciar el backend con el script definido en `backend/package.json`:

```bash
npm start
```

### Paso 3. Configurar e iniciar el frontend

Abrir otra terminal:

```bash
cd frontend
npm install
```

Verificar que `frontend/.env` tenga la URL de la API:

```env
VITE_API_URL=http://localhost:3000/api
```

Iniciar Vite:

```bash
npm run dev
```

Abrir http://localhost:5173 en el navegador.

> Si el proyecto utiliza nombres de variables o scripts diferentes, deben respetarse los definidos en los archivos `.env` y `package.json` correspondientes.

## 7. Endpoints de la API REST

**URL base:** `http://localhost:3000/api`  
**Documentación interactiva:** `http://localhost:3000/docs`

| Método | Endpoint | Descripción | Respuestas esperadas |
|---|---|---|---|
| GET | `/eventos?q=` | Listar o buscar eventos | 200, 500 |
| GET | `/eventos/:id` | Consultar un evento | 200, 404 |
| POST | `/eventos` | Registrar un evento | 201, 400, 500 |
| PUT | `/eventos/:id` | Actualizar un evento | 200, 400, 404 |
| DELETE | `/eventos/:id` | Eliminar un evento | 204, 404 |
| GET | `/participantes` | Listar participantes | 200, 500 |
| POST | `/participantes` | Registrar un participante | 201, 400, 409 |
| GET | `/eventos/:id/inscritos` | Consultar inscritos de un evento | 200, 500 |
| POST | `/inscripciones` | Registrar una inscripción | 201, 400, 404, 409 |
| DELETE | `/inscripciones/:id` | Anular una inscripción | 204, 404 |

Los códigos indicados representan las respuestas previstas según el diseño descrito; el comportamiento exacto debe verificarse en la implementación de cada endpoint.

### Ejemplo de solicitud: registrar un evento

**POST** `/api/eventos`

```json
{
  "titulo": "Taller Práctico de Testing Frontend con Jest",
  "tipo": "Taller",
  "fecha": "2026-12-22",
  "lugar": "Laboratorio 302",
  "ponente": "Mg. Ana Torres",
  "descripcion": "Pruebas unitarias y de integración con React Testing Library.",
  "cupo": 30
}
```

La documentación Swagger permite consultar los parámetros, probar los endpoints y revisar las respuestas de la API desde el navegador.

## 8. Pruebas automatizadas

El frontend incluye pruebas con Jest y React Testing Library para validar componentes, funcionalidades y flujos de integración.

De acuerdo con los resultados reportados para el proyecto:

- **Suites:** 6.
- **Pruebas automatizadas:** 14.
- **Cobertura reportada:** más de 86 % en sentencias y 91 % en líneas.

Estos porcentajes deben confirmarse ejecutando nuevamente el reporte de cobertura en el entorno actual.

### Ejecutar las pruebas con Docker

```bash
docker compose exec frontend npm test
```

### Ejecutar las pruebas localmente

```bash
cd frontend
npm test
```

### Generar el reporte de cobertura

Con Docker:

```bash
docker compose exec frontend npm test -- --coverage
```

Localmente:

```bash
cd frontend
npm test -- --coverage
```

Si Jest está configurado para generar el reporte HTML de Istanbul, se podrá consultar en:

```text
frontend/coverage/lcov-report/index.html
```

## 9. Prueba de resiliencia: API no disponible

Esta prueba permite comprobar cómo responde el frontend cuando el backend deja de estar disponible.

Con Docker Compose:

### Paso 1. Detener el backend

```bash
docker compose stop backend
```

### Paso 2. Probar la aplicación

Abrir o recargar:

```text
http://localhost:5173/eventos
```

La aplicación debería mostrar el mensaje o alerta de error de conexión implementado en el frontend, sin colapsar la interfaz.

### Paso 3. Volver a iniciar el backend

```bash
docker compose start backend
```

### Consultar los registros

```bash
docker compose logs -f backend
```

Para revisar también el frontend:

```bash
docker compose logs -f frontend
```

> Los comandos anteriores suponen que el servicio de backend en `docker-compose.yml` se llama `backend`. Si tiene otro nombre, utiliza el nombre definido en ese archivo.

## 10. Compilación para producción

Para generar la versión optimizada del frontend:

Con Docker:

```bash
docker compose exec frontend npm run build
```

En entorno local:

```bash
cd frontend
npm run build
```

Si la compilación finaliza correctamente, Vite genera los archivos de producción en:

```text
frontend/dist/
```

## 11. Comandos útiles de Docker Compose

| Acción | Comando |
|---|---|
| Construir e iniciar | `docker compose up --build -d` |
| Ver estado | `docker compose ps` |
| Ver todos los logs | `docker compose logs -f` |
| Ver logs del backend | `docker compose logs -f backend` |
| Detener servicios | `docker compose down` |
| Detener backend | `docker compose stop backend` |
| Iniciar backend | `docker compose start backend` |
| Reiniciar desde cero (elimina volúmenes) | `docker compose down -v` |

---

## 12. Entrega y verificación

Antes de presentar el proyecto, se recomienda comprobar lo siguiente:

- [ ] Docker Desktop está iniciado.
- [ ] El repositorio se clonó correctamente.
- [ ] `docker compose up --build -d` finalizó sin errores.
- [ ] Los tres servicios aparecen activos en `docker compose ps`.
- [ ] La aplicación abre en http://localhost:5173.
- [ ] Swagger abre en http://localhost:3000/docs.
- [ ] Se pueden registrar y consultar eventos.
- [ ] Se pueden registrar participantes.
- [ ] Se puede realizar y anular una inscripción.
- [ ] Las pruebas automatizadas se ejecutan correctamente.

**Fin del README.**
