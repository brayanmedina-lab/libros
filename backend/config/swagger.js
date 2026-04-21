const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Tienda de Libros API',
      version: '1.0.0',
      description: 'API REST para la Tienda de Libros',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Libro: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            titulo: { type: 'string' },
            autor: { type: 'string' },
            precio: { type: 'number' },
            descripcion: { type: 'string' },
            stock: { type: 'integer' },
            imagen: { type: 'string' },
            categoria: { type: 'string' },
          },
        },
        Orden: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            usuarioId: { type: 'integer' },
            fecha: { type: 'string', format: 'date-time' },
            estado: { type: 'string' },
            detalles: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  libro_id: { type: 'integer' },
                  titulo: { type: 'string' },
                  cantidad: { type: 'integer' },
                  precio_unitario: { type: 'number' },
                  subtotal: { type: 'number' },
                },
              },
            },
            total: { type: 'number' },
          },
        },
        LibroInput: {
          type: 'object',
          properties: {
            titulo: { type: 'string' },
            autor: { type: 'string' },
            precio: { type: 'number' },
            descripcion: { type: 'string' },
            stock: { type: 'integer' },
            imagen: { type: 'string' },
            categoria: { type: 'string' },
          },
        },
        DetalleOrden: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            orden_id: { type: 'integer' },
            libro_id: { type: 'integer' },
            titulo: { type: 'string' },
            cantidad: { type: 'integer' },
            precio_unitario: { type: 'number' },
            subtotal: { type: 'number' },
          },
        },
      },
    },
  },
  apis: ['./routes/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = specs;
