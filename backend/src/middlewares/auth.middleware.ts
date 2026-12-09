import { NextFunction, Request, Response } from 'express';
import { verifyAccessToken } from '../utils/security';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No autorizado: token faltante' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token) as Express.UserPayload;
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'No autorizado: token inválido o expirado' });
  }
};
