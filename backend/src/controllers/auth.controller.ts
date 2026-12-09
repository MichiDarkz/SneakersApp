import { Request, Response, NextFunction } from 'express';
import { createPasswordResetToken, loginUser, registerUser, resetPassword } from '../services/auth.service';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await registerUser(req.body);
    return res.status(201).json(result);
  } catch (error) {
    return next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await loginUser(req.body);
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

export const logout = async (_req: Request, res: Response) => {
  return res.status(200).json({ message: 'Sesión cerrada correctamente. El cliente debe eliminar el token.' });
};

export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await createPasswordResetToken(req.body.email);
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

export const resetPasswordController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await resetPassword(req.body);
    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};
