import { z } from 'zod';

const passwordSchema = z
  .string()
  .min(6, 'La contraseña debe tener mínimo 6 caracteres')
  .max(64, 'La contraseña no puede superar 64 caracteres');

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().trim().email('Correo electrónico inválido').toLowerCase(),
  password: passwordSchema
});

export const loginSchema = z.object({
  email: z.string().trim().email('Correo electrónico inválido').toLowerCase(),
  password: z.string().min(1, 'La contraseña es requerida')
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Correo electrónico inválido').toLowerCase()
});

export const resetPasswordSchema = z.object({
  token: z.string().min(8, 'Token inválido'),
  password: passwordSchema
});
