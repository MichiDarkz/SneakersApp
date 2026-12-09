import { Router } from 'express';
import { createOrder, deleteOrder, getOrderById, listOrders, updateOrder } from '../controllers/order.controller';
import { validateBody } from '../middlewares/validate.middleware';
import { createOrderSchema, updateOrderSchema } from '../schemas/order.schemas';

const router = Router();

/**
 * @openapi
 * /api/orders:
 *   get:
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *   post:
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 */
router.get('/', listOrders);
router.post('/', validateBody(createOrderSchema), createOrder);

/**
 * @openapi
 * /api/orders/{id}:
 *   get:
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *   put:
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 */
router.get('/:id', getOrderById);
router.put('/:id', validateBody(updateOrderSchema), updateOrder);
router.delete('/:id', deleteOrder);

export default router;
