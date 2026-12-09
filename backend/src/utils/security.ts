import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { env } from '../config/env';

export const hashPassword = (rawPassword: string) => bcrypt.hash(rawPassword, 10);
export const comparePassword = (rawPassword: string, hash: string) => bcrypt.compare(rawPassword, hash);

export const signAccessToken = (payload: { userId: number; email: string; name: string }) => {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'] });
};

export const verifyAccessToken = (token: string) => jwt.verify(token, env.jwtSecret);

export const generateRawToken = () => crypto.randomBytes(32).toString('hex');
export const sha256 = (value: string) => crypto.createHash('sha256').update(value).digest('hex');
