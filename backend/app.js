require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const specs = require('./config/swagger');

const librosRoutes = require('./routes/libros');
const authRoutes = require('./routes/auth');
const ordenesRoutes = require('./routes/ordenes');
const detalleOrdenRoutes = require('./routes/detalleOrden');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use('/api/libros', librosRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ordenes', ordenesRoutes);
app.use('/api/detalle-orden', detalleOrdenRoutes);

app.get('/', (req, res) => {
  res.json({
    mensaje: 'Tienda de Libros API',
    documentacion: '/api-docs',
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Documentación Swagger: http://localhost:${PORT}/api-docs`);
});

module.exports = app;
