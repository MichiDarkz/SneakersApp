import { Request, Response } from 'express';

export const getProfile = (req: Request, res: Response) => {
  return res.status(200).json({
    id: req.user?.id,
    email: req.user?.email ?? null,
    name: req.user?.user_metadata?.name ?? req.user?.email ?? 'Usuario'
  });
};
