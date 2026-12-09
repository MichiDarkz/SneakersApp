import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API - Sistema de personalización de sneakers',
      version: '1.0.0',
      description:
        'API REST con autenticación JWT, CRUD de diseños y pedidos, validaciones y reglas de negocio.'
    },
    servers: [{ url: 'http://localhost:4000' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        RegisterInput: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Juan David López' },
            email: { type: 'string', example: 'juan@example.com' },
            password: { type: 'string', example: 'Secreta123' }
          }
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'juan@example.com' },
            password: { type: 'string', example: 'Secreta123' }
          }
        },
        SneakerDesignInput: {
          type: 'object',
          required: ['nombre', 'estilo', 'colores', 'precioBase'],
          properties: {
            nombre: { type: 'string', example: 'Air Urban X' },
            estilo: { type: 'string', example: 'Streetwear' },
            colores: { type: 'string', example: 'Rojo, Blanco' },
            precioBase: { type: 'number', example: 320000 },
            estado: { type: 'string', enum: ['ACTIVO', 'INACTIVO'], example: 'ACTIVO' }
          }
        },
        CustomOrderInput: {
          type: 'object',
          required: ['cliente', 'designId', 'talla', 'fecha'],
          properties: {
            cliente: { type: 'string', example: 'Elian Lima' },
            designId: { type: 'integer', example: 1 },
            talla: { type: 'integer', example: 40 },
            fecha: { type: 'string', format: 'date-time', example: '2026-12-08T14:00:00.000Z' },
            estado: {
              type: 'string',
              enum: ['PENDIENTE', 'EN_PRODUCCION', 'COMPLETADO', 'CANCELADO'],
              example: 'PENDIENTE'
            },
            observacion: { type: 'string', example: 'Con iniciales en el talón' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.ts']
});
