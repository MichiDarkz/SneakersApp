import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';

export const getDashboardSummary = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const [designs, activeDesigns, orders, pendingOrders] = await Promise.all([
      prisma.sneakerDesign.count(),
      prisma.sneakerDesign.count({ where: { estado: 'ACTIVO' } }),
      prisma.customOrder.count(),
      prisma.customOrder.count({ where: { estado: 'PENDIENTE' } })
    ]);

    return res.status(200).json({
      totalDisenos: designs,
      disenosActivos: activeDesigns,
      totalPedidos: orders,
      pedidosPendientes: pendingOrders
    });
  } catch (error) {
    return next(error);
  }
};
