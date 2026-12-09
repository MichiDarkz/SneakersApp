import request from 'supertest';
import { execSync } from 'node:child_process';
import { prisma } from '../src/lib/prisma';
import { app } from '../src/app';

let token = '';
let designId = 0;
let orderId = 0;

beforeAll(async () => {
  execSync('npx prisma db push --skip-generate', { stdio: 'pipe' });
  await prisma.customOrder.deleteMany();
  await prisma.sneakerDesign.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Auth y seguridad', () => {
  it('debe bloquear acceso sin token (401)', async () => {
    const res = await request(app).get('/api/designs');
    expect(res.status).toBe(401);
  });

  it('debe registrar usuario', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Tester',
      email: 'tester@example.com',
      password: 'Secreta123'
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  it('debe iniciar sesión', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'tester@example.com',
      password: 'Secreta123'
    });

    expect(res.status).toBe(200);
    token = res.body.token;
  });
});

describe('CRUD Diseños y Pedidos', () => {
  it('debe crear un diseño activo', async () => {
    const res = await request(app)
      .post('/api/designs')
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Test Design',
        estilo: 'Urbano',
        colores: 'Negro, Rojo',
        precioBase: 200000,
        estado: 'ACTIVO'
      });

    expect(res.status).toBe(201);
    designId = res.body.id;
  });

  it('debe validar precio base > 0', async () => {
    const res = await request(app)
      .post('/api/designs')
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Inválido',
        estilo: 'Urbano',
        colores: 'Azul',
        precioBase: 0,
        estado: 'ACTIVO'
      });

    expect(res.status).toBe(400);
  });

  it('debe crear pedido con diseño activo', async () => {
    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        cliente: 'Cliente Test',
        designId,
        talla: 40,
        fecha: new Date().toISOString(),
        estado: 'PENDIENTE'
      });

    expect(res.status).toBe(201);
    orderId = res.body.id;
  });

  it('debe impedir pedido con diseño inactivo', async () => {
    const inactive = await request(app)
      .post('/api/designs')
      .set('Authorization', `Bearer ${token}`)
      .send({
        nombre: 'Inactivo',
        estilo: 'Retro',
        colores: 'Gris',
        precioBase: 150000,
        estado: 'INACTIVO'
      });

    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        cliente: 'No permitido',
        designId: inactive.body.id,
        talla: 39,
        fecha: new Date().toISOString(),
        estado: 'PENDIENTE'
      });

    expect(res.status).toBe(409);
  });

  it('debe impedir eliminar diseño con pedidos (409)', async () => {
    const res = await request(app)
      .delete(`/api/designs/${designId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(409);
  });

  it('debe eliminar pedido y luego permitir eliminar diseño', async () => {
    const deleteOrder = await request(app)
      .delete(`/api/orders/${orderId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteOrder.status).toBe(204);

    const deleteDesign = await request(app)
      .delete(`/api/designs/${designId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(deleteDesign.status).toBe(204);
  });
});

describe('Recuperación de contraseña', () => {
  it('debe generar token temporal y permitir restablecer contraseña', async () => {
    const forgot = await request(app).post('/api/auth/forgot-password').send({ email: 'tester@example.com' });
    expect(forgot.status).toBe(200);

    const tokenRecuperacion = forgot.body.tokenDesarrollo;
    expect(tokenRecuperacion).toBeDefined();

    const reset = await request(app).post('/api/auth/reset-password').send({
      token: tokenRecuperacion,
      password: 'NuevaClave123'
    });

    expect(reset.status).toBe(200);

    const login = await request(app).post('/api/auth/login').send({
      email: 'tester@example.com',
      password: 'NuevaClave123'
    });

    expect(login.status).toBe(200);
  });
});
