import { z } from 'zod';
import { ALLOWED_SIZES } from '../utils/constants';

const sizeSchema = z
  .number()
  .int('La talla debe ser un número entero')
  .refine((value) => ALLOWED_SIZES.includes(value as never), {
    message: `La talla debe ser una de estas: ${ALLOWED_SIZES.join(', ')}`
  });

export const createOrderSchema = z.object({
  cliente: z.string().trim().min(2, 'El cliente es obligatorio'),
  designId: z.number().int().positive(),
  talla: sizeSchema,
  fecha: z.string().datetime('La fecha debe tener formato ISO 8601'),
  estado: z.enum(['PENDIENTE', 'EN_PRODUCCION', 'COMPLETADO', 'CANCELADO']).default('PENDIENTE'),
  observacion: z.string().trim().max(250).optional().nullable()
});

export const updateOrderSchema = createOrderSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Debe enviar al menos un campo para actualizar' }
);
