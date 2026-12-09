# Sistema de personalización de sneakers (Caso de Estudio 4)

Proyecto full-stack académico para Ingeniería Web 2 (UNIMINUTO) con monorepo:

- `backend/`: API REST con Express 5 + TypeScript + Prisma + SQLite.
- `frontend/`: Aplicación React + Vite + Tailwind CSS.

## Integrantes
- Elian Lima Bejarano
- Juan David López

## Requisitos previos
- Node.js 20+ instalado.
- npm 10+.
- Windows con CMD (también funciona en PowerShell o Linux).

## Estructura
```
sneaker_customizer/
  backend/
  frontend/
  README.md
  .gitignore
  sneakers_personalizacion.postman_collection.json
  GUIA_PRUEBAS_MANUALES.md
```

## Variables de entorno
### Backend (`backend/.env`)
Copiar desde `backend/.env.example`.

Variables incluidas:
- `PORT`
- `NODE_ENV`
- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `RESET_TOKEN_EXPIRES_MINUTES`

> **Importante:** No subir secretos reales a GitHub.

### Frontend (`frontend/.env`)
Opcional, por defecto usa `http://localhost:4000/api`.

```env
VITE_API_URL=http://localhost:4000/api
```

## Instalación (CMD de Windows)
Desde la raíz del proyecto:

```cmd
cd backend
npm install
cd ..\frontend
npm install
cd ..
```

## Inicializar base de datos + seed (CMD)
```cmd
cd backend
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

Esto crea la base SQLite y datos de prueba.

### Usuario de prueba
- Correo: `demo@sneakers.com`
- Contraseña: `Secreta123`

## Levantar backend y frontend (2 terminales CMD)
### Terminal 1 (backend)
```cmd
cd backend
npm run dev
```
Backend: `http://localhost:4000`
Swagger: `http://localhost:4000/api-docs`

### Terminal 2 (frontend)
```cmd
cd frontend
npm run dev
```
Frontend: `http://localhost:5173`

## Pruebas automatizadas
```cmd
cd backend
npm test
```

## Build de producción
### Backend
```cmd
cd backend
npm run build
```

### Frontend
```cmd
cd frontend
npm run build
```

## Notas de autenticación y recuperación de contraseña
- El backend usa JWT + bcrypt (autenticación propia).
- Rutas privadas validan Bearer token y responden `401` cuando falta, es inválido o expiró.
- Recuperación de contraseña:
  - `POST /api/auth/forgot-password` genera token temporal.
  - En **desarrollo**, el token se imprime en consola y además se retorna como `tokenDesarrollo` para pruebas sin servidor de correo.
  - `POST /api/auth/reset-password` usa ese token para establecer nueva contraseña.

## Reglas de negocio implementadas
- Precio base de diseño debe ser > 0.
- No se crean/actualizan pedidos con diseño inexistente o inactivo.
- No se elimina un diseño con pedidos asociados (`409` con sugerencia de desactivarlo).
- Tallas permitidas: 35 a 44.
- Estados controlados para diseños y pedidos.

## Endpoints principales
| Módulo | Método | Endpoint | Protegido |
|---|---|---|---|
| Auth | POST | `/api/auth/register` | No |
| Auth | POST | `/api/auth/login` | No |
| Auth | POST | `/api/auth/logout` | Sí |
| Auth | POST | `/api/auth/forgot-password` | No |
| Auth | POST | `/api/auth/reset-password` | No |
| Usuario | GET | `/api/users/me` | Sí |
| Dashboard | GET | `/api/dashboard/summary` | Sí |
| Diseños | GET | `/api/designs` | Sí |
| Diseños | GET | `/api/designs/:id` | Sí |
| Diseños | POST | `/api/designs` | Sí |
| Diseños | PUT | `/api/designs/:id` | Sí |
| Diseños | DELETE | `/api/designs/:id` | Sí |
| Pedidos | GET | `/api/orders` | Sí |
| Pedidos | GET | `/api/orders/:id` | Sí |
| Pedidos | POST | `/api/orders` | Sí |
| Pedidos | PUT | `/api/orders/:id` | Sí |
| Pedidos | DELETE | `/api/orders/:id` | Sí |

## Colección Postman
Importar el archivo:
- `sneakers_personalizacion.postman_collection.json`

Contiene carpetas de:
- Auth
- Diseños
- Pedidos

y variables para `baseUrl`, `token`, `designId`, `orderId`, `resetToken`.

## Evidencia de pruebas manuales
Ver archivo:
- `GUIA_PRUEBAS_MANUALES.md`
