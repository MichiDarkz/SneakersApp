import { z } from 'zod';

export const createDesignSchema = z.object({
  nombre: z.string().trim().min(2, 'El nombre es obligatorio'),
  estilo: z.string().trim().min(2, 'El estilo es obligatorio'),
  colores: z.string().trim().min(2, 'Los colores son obligatorios'),
  precioBase: z.number().positive('El precio base debe ser mayor que cero'),
  estado: z.enum(['ACTIVO', 'INACTIVO']).default('ACTIVO')
});

export const updateDesignSchema = createDesignSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Debe enviar al menos un campo para actualizar' }
);
