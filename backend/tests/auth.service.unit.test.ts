describe('createPasswordResetToken (unidad)', () => {
  beforeEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
  });

  it('debe llamar al servicio de correo cuando SMTP está configurado y no retornar tokenDesarrollo', async () => {
    const sendPasswordResetEmail = jest.fn().mockResolvedValue(true);

    jest.doMock('../src/lib/prisma', () => ({
      prisma: {
        user: {
          findUnique: jest.fn().mockResolvedValue({ id: 10, email: 'smtp@demo.com', name: 'SMTP User' })
        },
        passwordResetToken: {
          create: jest.fn().mockResolvedValue({ id: 1 })
        }
      }
    }));

    jest.doMock('../src/config/env', () => ({
      env: {
        resetTokenExpiresMinutes: 15,
        frontendUrl: 'http://localhost:5173',
        frontendResetPath: '/restablecer',
        nodeEnv: 'development'
      },
      hasSmtpConfig: true
    }));

    jest.doMock('../src/utils/security', () => ({
      comparePassword: jest.fn(),
      hashPassword: jest.fn(),
      signAccessToken: jest.fn(),
      generateRawToken: jest.fn(() => 'token_prueba_smtp'),
      sha256: jest.fn(() => 'hash_token_prueba')
    }));

    jest.doMock('../src/services/mail.service', () => ({
      sendPasswordResetEmail
    }));

    const { createPasswordResetToken } = await import('../src/services/auth.service');

    const response = await createPasswordResetToken('smtp@demo.com');

    expect(sendPasswordResetEmail).toHaveBeenCalledTimes(1);
    expect(sendPasswordResetEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'smtp@demo.com',
        expiresInMinutes: 15,
        resetLink: 'http://localhost:5173/restablecer?token=token_prueba_smtp'
      })
    );
    expect(response).toEqual({ message: 'Si el correo existe, se ha generado un enlace de recuperación.' });
    expect(response).not.toHaveProperty('tokenDesarrollo');
  });

  it('debe mantener fallback con tokenDesarrollo cuando SMTP no está configurado en desarrollo', async () => {
    const sendPasswordResetEmail = jest.fn().mockResolvedValue(false);

    jest.doMock('../src/lib/prisma', () => ({
      prisma: {
        user: {
          findUnique: jest.fn().mockResolvedValue({ id: 11, email: 'local@demo.com', name: 'Local User' })
        },
        passwordResetToken: {
          create: jest.fn().mockResolvedValue({ id: 2 })
        }
      }
    }));

    jest.doMock('../src/config/env', () => ({
      env: {
        resetTokenExpiresMinutes: 15,
        frontendUrl: 'http://localhost:5173',
        frontendResetPath: '/restablecer',
        nodeEnv: 'development'
      },
      hasSmtpConfig: false
    }));

    jest.doMock('../src/utils/security', () => ({
      comparePassword: jest.fn(),
      hashPassword: jest.fn(),
      signAccessToken: jest.fn(),
      generateRawToken: jest.fn(() => 'token_fallback_local'),
      sha256: jest.fn(() => 'hash_token_fallback_local')
    }));

    jest.doMock('../src/services/mail.service', () => ({
      sendPasswordResetEmail
    }));

    const { createPasswordResetToken } = await import('../src/services/auth.service');

    const response = await createPasswordResetToken('local@demo.com');

    expect(sendPasswordResetEmail).toHaveBeenCalledTimes(1);
    expect(response).toEqual({
      message: 'Si el correo existe, se ha generado un enlace de recuperación.',
      tokenDesarrollo: 'token_fallback_local'
    });
  });
});
