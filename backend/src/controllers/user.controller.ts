import { Request, Response } from 'express';

export const getProfile = (req: Request, res: Response) => {
  return res.status(200).json({
    id: req.user?.userId,
    email: req.user?.email,
    name: req.user?.name
  });
};
