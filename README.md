# Sistema de personalización de sneakers (Caso de Estudio 4)

Proyecto full-stack académico para Ingeniería Web 2 (UNIMINUTO) con monorepo:

- `backend/`: API REST con Express 5 + TypeScript + Prisma + SQLite.
- `frontend/`: Aplicación React + Vite + Tailwind CSS.
- **Autenticación de usuarios**: Supabase Auth.
- **Datos de negocio (diseños y pedidos)**: SQLite con Prisma.

## Integrantes
- Elian Lima Bejarano
- Juan David López

## Requisitos previos
- Node.js 20+
- npm 10+
- Windows CMD (compatible también con PowerShell/Linux)

## Estructura
```text
sneaker_customizer/
  backend/
  frontend/
  README.md
  .gitignore
  sneakers_personalizacion.postman_collection.json
  GUIA_PRUEBAS_MANUALES.md
```

## 1) Crear proyecto en Supabase (Auth)
1. Ir a https://supabase.com y crear una cuenta/iniciar sesión.
2. Crear un proyecto nuevo.
3. Esperar a que termine el aprovisionamiento.
4. Entrar al proyecto y abrir **Settings > API**.
5. Copiar:
   - **Project URL**
   - **anon public key**
6. Abrir **Authentication > URL Configuration**.
7. Configurar la URL de redirección para recuperación de contraseña:
   - `http://localhost:5173/restablecer`

> No usar ni versionar la `service_role key` en este proyecto.

## 2) Variables de entorno

### Backend (`backend/.env`)
Copiar desde `backend/.env.example`.

Variables requeridas:
- `PORT`
- `NODE_ENV`
- `DATABASE_URL`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

Ejemplo:
```env
PORT=4000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
SUPABASE_URL="https://TU-PROYECTO.supabase.co"
SUPABASE_ANON_KEY="TU_SUPABASE_ANON_KEY"
```

### Frontend (`frontend/.env`)
Copiar desde `frontend/.env.example`.

Variables:
- `VITE_API_URL`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SUPABASE_RESET_REDIRECT_URL`

Ejemplo:
```env
VITE_API_URL=http://localhost:4000/api
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_SUPABASE_ANON_KEY
VITE_SUPABASE_RESET_REDIRECT_URL=http://localhost:5173/restablecer
```

### ¿Qué pasa si no configuro Supabase?
- El frontend no podrá iniciar sesión/registrar/recuperar contraseña.
- El backend responderá `401` en rutas privadas cuando el token sea inválido o inexistente.
- Si faltan variables obligatorias al arrancar backend, fallará con error de configuración.

## 3) Instalación (CMD)
Desde la raíz del proyecto:

```cmd
cd backend
npm install
cd ..\frontend
npm install
cd ..
```

## 4) Inicializar base de datos SQLite (CMD)
```cmd
cd backend
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

El seed crea **diseños y pedidos** de ejemplo. Los usuarios ya no se crean localmente porque los gestiona Supabase Auth.

## 5) Ejecutar backend y frontend (CMD)
### Terminal 1 - Backend
```cmd
cd backend
npm run dev
```
- Backend: `http://localhost:4000`
- Swagger: `http://localhost:4000/api-docs`

### Terminal 2 - Frontend
```cmd
cd frontend
npm run dev
```
- Frontend: `http://localhost:5173`

## 6) Autenticación con Supabase
- Registro y login se hacen en frontend con Supabase SDK.
- Recuperación de contraseña envía correo desde Supabase.
- Restablecimiento se completa en `/restablecer` usando el enlace del correo.
- El backend valida el `Bearer token` en cada endpoint privado consultando Supabase (`auth.getUser`).

## 7) Pruebas automatizadas
### Backend
```cmd
cd backend
npm test
```
Cubre:
- `401` por token ausente
- `401` por token inválido
- reglas de negocio de diseños y pedidos (incluido `409` al borrar diseño con pedidos)

### Build
```cmd
cd backend
npm run build
cd ..\frontend
npm run build
```

## 8) Reglas de negocio implementadas
- Precio base de diseño > 0.
- No se permiten pedidos sobre diseños inexistentes o inactivos.
- No se permite eliminar diseño con pedidos asociados (`409`).
- Tallas permitidas: 35 a 44.

## 9) Endpoints principales del backend
> Todos requieren token Supabase excepto `/health` y `/api-docs`.

| Módulo | Método | Endpoint | Protegido |
|---|---|---|---|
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

## 10) Postman
Importar:
- `sneakers_personalizacion.postman_collection.json`

La colección usa variable `token` (Bearer de Supabase).

## 11) Evidencia de pruebas manuales
Ver:
- `GUIA_PRUEBAS_MANUALES.md`
