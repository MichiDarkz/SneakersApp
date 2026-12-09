import { prisma } from '../lib/prisma';
import { AppError } from '../utils/errors';
import { comparePassword, generateRawToken, hashPassword, sha256, signAccessToken } from '../utils/security';
import { env, hasSmtpConfig } from '../config/env';
import { sendPasswordResetEmail } from './mail.service';

export const registerUser = async (payload: { name: string; email: string; password: string }) => {
  const existing = await prisma.user.findUnique({ where: { email: payload.email } });
  if (existing) {
    throw new AppError('El correo ya está registrado', 409);
  }

  const passwordHash = await hashPassword(payload.password);
  const user = await prisma.user.create({
    data: {
      name: payload.name,
      email: payload.email,
      passwordHash
    }
  });

  const token = signAccessToken({ userId: user.id, email: user.email, name: user.name });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
};

export const loginUser = async (payload: { email: string; password: string }) => {
  const user = await prisma.user.findUnique({ where: { email: payload.email } });
  if (!user) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const valid = await comparePassword(payload.password, user.passwordHash);
  if (!valid) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const token = signAccessToken({ userId: user.id, email: user.email, name: user.name });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
};

const buildResetLink = (rawToken: string) => {
  const normalizedUrl = env.frontendUrl.endsWith('/') ? env.frontendUrl.slice(0, -1) : env.frontendUrl;
  const normalizedPath = env.frontendResetPath.startsWith('/') ? env.frontendResetPath : `/${env.frontendResetPath}`;
  const url = new URL(`${normalizedUrl}${normalizedPath}`);
  url.searchParams.set('token', rawToken);
  return url.toString();
};

export const createPasswordResetToken = async (email: string) => {
  const genericMessage = 'Si el correo existe, se ha generado un enlace de recuperación.';
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return { message: genericMessage };
  }

  const rawToken = generateRawToken();
  const tokenHash = sha256(rawToken);
  const expiresAt = new Date(Date.now() + env.resetTokenExpiresMinutes * 60 * 1000);

  await prisma.passwordResetToken.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt
    }
  });

  const resetLink = buildResetLink(rawToken);
  const emailSent = await sendPasswordResetEmail({
    to: user.email,
    resetLink,
    expiresInMinutes: env.resetTokenExpiresMinutes
  });

  const response: Record<string, string> = {
    message: genericMessage
  };

  if (!hasSmtpConfig) {
    console.warn('[RESET PASSWORD] Fallback activo: SMTP no configurado.');
    console.warn(`[RESET PASSWORD] Enlace temporal para pruebas: ${resetLink}`);
  } else if (!emailSent) {
    console.warn('[RESET PASSWORD] Falló el envío SMTP. Se mantiene respuesta genérica por seguridad.');
  }

  if (!hasSmtpConfig && env.nodeEnv !== 'production') {
    response.tokenDesarrollo = rawToken;
  }

  return response;
};

export const resetPassword = async (payload: { token: string; password: string }) => {
  const tokenHash = sha256(payload.token);

  const resetToken = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    include: { user: true }
  });

  if (!resetToken || resetToken.used || resetToken.expiresAt < new Date()) {
    throw new AppError('Token inválido o expirado', 400);
  }

  const passwordHash = await hashPassword(payload.password);

  await prisma.$transaction([
    prisma.user.update({ where: { id: resetToken.userId }, data: { passwordHash } }),
    prisma.passwordResetToken.update({ where: { id: resetToken.id }, data: { used: true } })
  ]);

  return { message: 'Contraseña actualizada correctamente' };
};
