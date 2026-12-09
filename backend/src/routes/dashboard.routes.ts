import { Router } from 'express';
import { getDashboardSummary } from '../controllers/dashboard.controller';

const router = Router();

/**
 * @openapi
 * /api/dashboard/summary:
 *   get:
 *     tags: [Dashboard]
 *     summary: Resumen general del panel
 *     security:
 *       - bearerAuth: []
 */
router.get('/summary', getDashboardSummary);

export default router;
