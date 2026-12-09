import nodemailer, { Transporter } from 'nodemailer';
import { env, hasSmtpConfig } from '../config/env';

type ResetMailInput = {
  to: string;
  resetLink: string;
  expiresInMinutes: number;
};

let transporter: Transporter | null = null;

const getTransporter = () => {
  if (!hasSmtpConfig) {
    return null;
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass
      }
    });
  }

  return transporter;
};

export const sendPasswordResetEmail = async ({ to, resetLink, expiresInMinutes }: ResetMailInput): Promise<boolean> => {
  const client = getTransporter();

  if (!client) {
    console.warn('[SMTP] Correo no enviado: configuración SMTP incompleta. Se registrará el enlace en consola.');
    console.warn(`[SMTP] Enlace de recuperación (fallback): ${resetLink}`);
    return false;
  }

  const subject = 'Recuperación de contraseña - Sneakers Customizer';
  const text = [
    'Hola,',
    '',
    'Recibimos una solicitud para restablecer tu contraseña en Sneakers Customizer.',
    'Haz clic en el siguiente enlace para crear una nueva contraseña:',
    resetLink,
    '',
    `Este enlace vence en ${expiresInMinutes} minutos.`,
    'Si no solicitaste este cambio, puedes ignorar este correo.'
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #1f2937;">
      <h2 style="margin-bottom: 8px;">Recuperación de contraseña</h2>
      <p>Hola,</p>
      <p>Recibimos una solicitud para restablecer tu contraseña en <strong>Sneakers Customizer</strong>.</p>
      <p>
        Puedes restablecerla haciendo clic en este enlace:<br />
        <a href="${resetLink}" target="_blank" rel="noopener noreferrer">${resetLink}</a>
      </p>
      <p><strong>Vigencia:</strong> ${expiresInMinutes} minutos.</p>
      <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>
    </div>
  `;

  try {
    await client.sendMail({
      from: `"${env.smtpFromName}" <${env.smtpFromEmail}>`,
      to,
      subject,
      text,
      html
    });

    console.log(`[SMTP] Correo de recuperación enviado a ${to}`);
    return true;
  } catch (error) {
    console.error('[SMTP] No se pudo enviar el correo de recuperación. Verifica host, puerto o credenciales SMTP.');
    if (error instanceof Error) {
      console.error(`[SMTP] Detalle técnico controlado: ${error.message}`);
    }
    return false;
  }
};
