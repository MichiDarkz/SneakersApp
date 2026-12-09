import { NextFunction, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../utils/errors';

const validateDesignForOrder = async (designId: number) => {
  const design = await prisma.sneakerDesign.findUnique({ where: { id: designId } });
  if (!design) {
    throw new AppError('No se puede registrar el pedido: el diseño no existe', 400);
  }
  if (design.estado !== 'ACTIVO') {
    throw new AppError('No se puede registrar el pedido: el diseño está inactivo', 409);
  }
};

export const listOrders = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await prisma.customOrder.findMany({
      orderBy: { id: 'asc' },
      include: { design: true }
    });
    return res.status(200).json(orders);
  } catch (error) {
    return next(error);
  }
};

export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const order = await prisma.customOrder.findUnique({ where: { id }, include: { design: true } });
    if (!order) {
      throw new AppError('Pedido no encontrado', 404);
    }
    return res.status(200).json(order);
  } catch (error) {
    return next(error);
  }
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await validateDesignForOrder(req.body.designId);
    const order = await prisma.customOrder.create({
      data: {
        ...req.body,
        fecha: new Date(req.body.fecha)
      },
      include: { design: true }
    });
    return res.status(201).json(order);
  } catch (error) {
    return next(error);
  }
};

export const updateOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.customOrder.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Pedido no encontrado', 404);
    }

    if (req.body.designId) {
      await validateDesignForOrder(req.body.designId);
    }

    const updated = await prisma.customOrder.update({
      where: { id },
      data: {
        ...req.body,
        fecha: req.body.fecha ? new Date(req.body.fecha) : undefined
      },
      include: { design: true }
    });

    return res.status(200).json(updated);
  } catch (error) {
    return next(error);
  }
};

export const deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.customOrder.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Pedido no encontrado', 404);
    }

    await prisma.customOrder.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
