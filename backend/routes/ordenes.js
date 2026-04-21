const express = require('express');
const router = express.Router();
const { crearOrden, getMisOrdenes, getOrdenById } = require('../controllers/ordenesController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/ordenes:
 *   post:
 *     summary: Crea una nueva orden de compra
 *     tags: [Órdenes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     libroId:
 *                       type: integer
 *                     cantidad:
 *                       type: integer
 *     responses:
 *       201:
 *         description: Orden creada exitosamente
 *       400:
 *         description: Carrito vacío o stock insuficiente
 *       401:
 *         description: No autenticado
 */
router.post('/', authMiddleware, crearOrden);

/**
 * @swagger
 * /api/ordenes/mis-ordenes:
 *   get:
 *     summary: Obtiene el historial de órdenes del usuario autenticado
 *     tags: [Órdenes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Historial de órdenes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Orden'
 *       401:
 *         description: No autenticado
 */
router.get('/mis-ordenes', authMiddleware, getMisOrdenes);

/**
 * @swagger
 * /api/ordenes/{id}:
 *   get:
 *     summary: Obtiene una orden específica por ID
 *     tags: [Órdenes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la orden
 *     responses:
 *       200:
 *         description: Detalles de la orden
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Orden'
 *       404:
 *         description: Orden no encontrada
 *       401:
 *         description: No autenticado
 */
router.get('/:id', authMiddleware, getOrdenById);

module.exports = router;
