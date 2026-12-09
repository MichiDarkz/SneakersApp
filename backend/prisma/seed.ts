import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.customOrder.deleteMany();
  await prisma.sneakerDesign.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('Secreta123', 10);

  const user = await prisma.user.create({
    data: {
      name: 'Usuario Demo',
      email: 'demo@sneakers.com',
      passwordHash
    }
  });

  const d1 = await prisma.sneakerDesign.create({
    data: {
      nombre: 'Urban Flame',
      estilo: 'Streetwear',
      colores: 'Rojo, Negro',
      precioBase: 350000,
      estado: 'ACTIVO'
    }
  });

  const d2 = await prisma.sneakerDesign.create({
    data: {
      nombre: 'Classic Ocean',
      estilo: 'Casual',
      colores: 'Azul, Blanco',
      precioBase: 290000,
      estado: 'ACTIVO'
    }
  });

  await prisma.sneakerDesign.create({
    data: {
      nombre: 'Retro Gray',
      estilo: 'Retro',
      colores: 'Gris, Blanco',
      precioBase: 270000,
      estado: 'INACTIVO'
    }
  });

  await prisma.customOrder.createMany({
    data: [
      {
        cliente: 'Elian Lima',
        designId: d1.id,
        talla: 40,
        fecha: new Date('2026-12-08T15:00:00.000Z'),
        estado: 'PENDIENTE',
        observacion: 'Con suelas blancas'
      },
      {
        cliente: 'Juan David López',
        designId: d2.id,
        talla: 42,
        fecha: new Date('2026-12-10T10:30:00.000Z'),
        estado: 'EN_PRODUCCION',
        observacion: 'Agregar iniciales'
      }
    ]
  });

  console.log('Seed completado. Usuario de prueba: demo@sneakers.com / Secreta123');
  console.log(`Usuario creado: ${user.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
