import { NextFunction, Request, Response } from 'express';
import { verifySupabaseAccessToken } from '../services/supabase.service';

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No autorizado: token faltante' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const user = await verifySupabaseAccessToken(token);
    if (!user) {
      return res.status(401).json({ message: 'No autorizado: token inválido o expirado' });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ message: 'No autorizado: token inválido o expirado' });
  }
};
