const express = require('express');
const router = express.Router();
const {
  getDetalleOrden,
  agregarDetalleOrden,
  actualizarDetalleOrden,
  eliminarDetalleOrden,
} = require('../controllers/detalleOrdenController');
const authMiddleware = require('../middleware/authMiddleware');

/**
 * @swagger
 * /api/detalle-orden/{ordenId}:
 *   get:
 *     summary: Obtiene los detalles de una orden específica
 *     tags: [Detalle Orden]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: ordenId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la orden
 *     responses:
 *       200:
 *         description: Lista de detalles de la orden
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/DetalleOrden'
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Orden no encontrada
 */
router.get('/:ordenId', authMiddleware, getDetalleOrden);

/**
 * @swagger
 * /api/detalle-orden/{ordenId}:
 *   post:
 *     summary: Agrega un libro a una orden existente
 *     tags: [Detalle Orden]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: ordenId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la orden
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - libro_id
 *               - cantidad
 *             properties:
 *               libro_id:
 *                 type: integer
 *                 description: ID del libro
 *               cantidad:
 *                 type: integer
 *                 description: Cantidad a agregar
 *     responses:
 *       201:
 *         description: Detalle agregado exitosamente
 *       400:
 *         description: Datos inválidos o stock insuficiente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Orden o libro no encontrado
 */
router.post('/:ordenId', authMiddleware, agregarDetalleOrden);

/**
 * @swagger
 * /api/detalle-orden/{id}:
 *   put:
 *     summary: Actualiza la cantidad de un detalle de orden
 *     tags: [Detalle Orden]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del detalle de orden
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cantidad
 *             properties:
 *               cantidad:
 *                 type: integer
 *                 description: Nueva cantidad
 *     responses:
 *       200:
 *         description: Detalle actualizado exitosamente
 *       400:
 *         description: Cantidad inválida o stock insuficiente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Detalle no encontrado
 */
router.put('/:id', authMiddleware, actualizarDetalleOrden);

/**
 * @swagger
 * /api/detalle-orden/{id}:
 *   delete:
 *     summary: Elimina un detalle de orden y restaura el stock
 *     tags: [Detalle Orden]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del detalle de orden
 *     responses:
 *       200:
 *         description: Detalle eliminado exitosamente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Detalle no encontrado
 */
router.delete('/:id', authMiddleware, eliminarDetalleOrden);

module.exports = router;
