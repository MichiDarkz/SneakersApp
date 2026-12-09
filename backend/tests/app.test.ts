import request from 'supertest';
import { execSync } from 'node:child_process';
import { prisma } from '../src/lib/prisma';

const mockVerifySupabaseAccessToken = jest.fn();

jest.mock('../src/services/supabase.service', () => ({
  verifySupabaseAccessToken: (token: string) => mockVerifySupabaseAccessToken(token)
}));

const { app } = require('../src/app');

const validToken = 'token_supabase_valido';

beforeAll(async () => {
  execSync('npx prisma db push --skip-generate --accept-data-loss', { stdio: 'pipe' });
  await prisma.customOrder.deleteMany();
  await prisma.sneakerDesign.deleteMany();
});

beforeEach(() => {
  mockVerifySupabaseAccessToken.mockReset();
  mockVerifySupabaseAccessToken.mockImplementation(async (token: string) => {
    if (token === validToken) {
      return {
        id: 'supabase-user-id',
        email: 'usuario@supabase.com',
        user_metadata: { name: 'Usuario Supabase' }
      };
    }
    return null;
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Auth con Supabase en middleware', () => {
  it('debe bloquear acceso sin token (401)', async () => {
    const res = await request(app).get('/api/designs');
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/token faltante/i);
  });

  it('debe bloquear token inválido (401)', async () => {
    const res = await request(app).get('/api/designs').set('Authorization', 'Bearer token_invalido');
    expect(res.status).toBe(401);
    expect(res.body.message).toMatch(/token inválido o expirado/i);
  });

  it('debe permitir acceder al perfil con token válido', async () => {
    const res = await request(app).get('/api/users/me').set('Authorization', `Bearer ${validToken}`);
    expect(res.status).toBe(200);
    expect(res.body.email).toBe('usuario@supabase.com');
  });
});

describe('CRUD Diseños y Pedidos con reglas de negocio', () => {
  let designId = 0;
  let orderId = 0;

  it('debe crear un diseño activo', async () => {
    const res = await request(app)
      .post('/api/designs')
      .set('Authorization', `Bearer ${validToken}`)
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
      .set('Authorization', `Bearer ${validToken}`)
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
      .set('Authorization', `Bearer ${validToken}`)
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
      .set('Authorization', `Bearer ${validToken}`)
      .send({
        nombre: 'Inactivo',
        estilo: 'Retro',
        colores: 'Gris',
        precioBase: 150000,
        estado: 'INACTIVO'
      });

    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${validToken}`)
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
      .set('Authorization', `Bearer ${validToken}`);

    expect(res.status).toBe(409);
  });

  it('debe eliminar pedido y luego permitir eliminar diseño', async () => {
    const deleteOrder = await request(app)
      .delete(`/api/orders/${orderId}`)
      .set('Authorization', `Bearer ${validToken}`);

    expect(deleteOrder.status).toBe(204);

    const deleteDesign = await request(app)
      .delete(`/api/designs/${designId}`)
      .set('Authorization', `Bearer ${validToken}`);

    expect(deleteDesign.status).toBe(204);
  });
});
