import dotenv from 'dotenv';

dotenv.config();

const required = ['DATABASE_URL', 'JWT_SECRET'];
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Falta variable de entorno requerida: ${key}`);
  }
}

const toBoolean = (value: string | undefined, fallback = false): boolean => {
  if (!value) return fallback;
  return value.toLowerCase() === 'true';
};

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL as string,
  jwtSecret: process.env.JWT_SECRET as string,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
  resetTokenExpiresMinutes: Number(process.env.RESET_TOKEN_EXPIRES_MINUTES ?? 15),
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  frontendResetPath: process.env.FRONTEND_RESET_PATH ?? '/restablecer',
  smtpHost: process.env.SMTP_HOST,
  smtpPort: Number(process.env.SMTP_PORT ?? 587),
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS,
  smtpSecure: toBoolean(process.env.SMTP_SECURE, false),
  smtpFromEmail: process.env.SMTP_FROM_EMAIL,
  smtpFromName: process.env.SMTP_FROM_NAME ?? 'Sistema Sneakers Customizer'
};

export const hasSmtpConfig =
  Boolean(env.smtpHost) &&
  Boolean(env.smtpUser) &&
  Boolean(env.smtpPass) &&
  Boolean(env.smtpFromEmail) &&
  Number.isFinite(env.smtpPort);
