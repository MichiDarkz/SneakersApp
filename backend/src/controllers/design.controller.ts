import { NextFunction, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../utils/errors';

export const listDesigns = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const designs = await prisma.sneakerDesign.findMany({
      orderBy: { id: 'asc' },
      include: { _count: { select: { pedidos: true } } }
    });
    return res.status(200).json(designs);
  } catch (error) {
    return next(error);
  }
};

export const getDesignById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const design = await prisma.sneakerDesign.findUnique({ where: { id } });
    if (!design) {
      throw new AppError('Diseño no encontrado', 404);
    }
    return res.status(200).json(design);
  } catch (error) {
    return next(error);
  }
};

export const createDesign = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const design = await prisma.sneakerDesign.create({ data: req.body });
    return res.status(201).json(design);
  } catch (error) {
    return next(error);
  }
};

export const updateDesign = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.sneakerDesign.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Diseño no encontrado', 404);
    }

    const updated = await prisma.sneakerDesign.update({ where: { id }, data: req.body });
    return res.status(200).json(updated);
  } catch (error) {
    return next(error);
  }
};

export const deleteDesign = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);

    const existing = await prisma.sneakerDesign.findUnique({
      where: { id },
      include: { _count: { select: { pedidos: true } } }
    });

    if (!existing) {
      throw new AppError('Diseño no encontrado', 404);
    }

    if (existing._count.pedidos > 0) {
      throw new AppError(
        'No se puede eliminar el diseño porque tiene pedidos asociados. Sugerencia: cambie su estado a INACTIVO.',
        409
      );
    }

    await prisma.sneakerDesign.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};
