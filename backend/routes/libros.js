const express = require('express');
const router = express.Router();
const {
  getLibros,
  getLibroById,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
} = require('../controllers/librosController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/libros:
 *   get:
 *     summary: Obtiene la lista de libros
 *     description: Devuelve todos los libros disponibles, con opción de búsqueda
 *     tags: [Libros]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: Término de búsqueda (título, autor o categoría)
 *     responses:
 *       200:
 *         description: Lista de libros
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Libro'
 *   post:
 *     summary: Crea un nuevo libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LibroInput'
 *     responses:
 *       201:
 *         description: Libro creado exitosamente
 *       401:
 *         description: No autenticado
 */
router.get('/', getLibros);
router.post('/', authMiddleware, crearLibro);

/**
 * @swagger
 * /api/libros/{id}:
 *   get:
 *     summary: Obtiene un libro por ID
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Detalles del libro
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Libro'
 *       404:
 *         description: Libro no encontrado
 *   put:
 *     summary: Actualiza un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LibroInput'
 *     responses:
 *       200:
 *         description: Libro actualizado exitosamente
 *       404:
 *         description: Libro no encontrado
 *   delete:
 *     summary: Elimina un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Libro eliminado exitosamente
 *       404:
 *         description: Libro no encontrado
 */
router.get('/:id', getLibroById);
router.put('/:id', authMiddleware, actualizarLibro);
router.delete('/:id', authMiddleware, eliminarLibro);

module.exports = router;
