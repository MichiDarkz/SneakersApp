import { Router } from 'express';
import { createDesign, deleteDesign, getDesignById, listDesigns, updateDesign } from '../controllers/design.controller';
import { validateBody } from '../middlewares/validate.middleware';
import { createDesignSchema, updateDesignSchema } from '../schemas/design.schemas';

const router = Router();

/**
 * @openapi
 * /api/designs:
 *   get:
 *     tags: [Diseños]
 *     summary: Listar diseños
 *     security:
 *       - bearerAuth: []
 *   post:
 *     tags: [Diseños]
 *     summary: Crear diseño
 *     security:
 *       - bearerAuth: []
 */
router.get('/', listDesigns);
router.post('/', validateBody(createDesignSchema), createDesign);

/**
 * @openapi
 * /api/designs/{id}:
 *   get:
 *     tags: [Diseños]
 *     summary: Obtener diseño por id
 *     security:
 *       - bearerAuth: []
 *   put:
 *     tags: [Diseños]
 *     summary: Actualizar diseño
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     tags: [Diseños]
 *     summary: Eliminar diseño
 *     security:
 *       - bearerAuth: []
 */
router.get('/:id', getDesignById);
router.put('/:id', validateBody(updateDesignSchema), updateDesign);
router.delete('/:id', deleteDesign);

export default router;
