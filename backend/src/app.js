const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./config/swagger');
const errorHandler = require('./middlewares/errorHandler');

const eventosRoutes = require('./routes/eventos.routes');
const participantesRoutes = require('./routes/participantes.routes');
const inscripcionesRoutes = require('./routes/inscripciones.routes');

const app = express();
app.use(cors());
app.use(express.json());

// Documentación interactiva Swagger UI
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rutas REST API
app.use('/api/eventos', eventosRoutes);
app.use('/api/participantes', participantesRoutes);
app.use('/api/inscripciones', inscripcionesRoutes);

// Middleware global de errores
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API Eventos UC corriendo en http://localhost:${PORT}`);
  console.log(`Documentación Swagger en http://localhost:${PORT}/docs`);
});