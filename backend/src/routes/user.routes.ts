import { Router } from 'express';
import { getProfile } from '../controllers/user.controller';

const router = Router();

/**
 * @openapi
 * /api/users/me:
 *   get:
 *     tags: [Usuarios]
 *     summary: Perfil del usuario autenticado
 *     security:
 *       - bearerAuth: []
 */
router.get('/me', getProfile);

export default router;
