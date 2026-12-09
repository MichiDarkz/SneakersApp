import { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/errors';

export const notFoundHandler = (_req: Request, res: Response) => {
  return res.status(404).json({ message: 'Recurso no encontrado' });
};

export const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  console.error('Error no controlado:', error);
  return res.status(500).json({ message: 'Error interno del servidor' });
};
