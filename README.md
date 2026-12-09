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
```text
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
- `FRONTEND_URL`
- `FRONTEND_RESET_PATH`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM_EMAIL`
- `SMTP_FROM_NAME`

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

## Configuración de correo SMTP (recuperación de contraseña)
El backend usa **Nodemailer con SMTP genérico** para que funcione con cualquier proveedor.

### Opción A: Gmail (contraseña de aplicación) — paso a paso
1. Entra a tu cuenta de Google.
2. Ve a **Seguridad**.
3. Activa **Verificación en dos pasos**.
4. Busca **Contraseñas de aplicaciones**.
5. Crea una contraseña para **Correo** (u opción "Otra").
6. Copia la contraseña generada (16 caracteres) y úsala como `SMTP_PASS`.

Ejemplo de configuración Gmail en `backend/.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=tu_correo@gmail.com
SMTP_PASS=tu_contrasena_de_aplicacion
SMTP_FROM_EMAIL=tu_correo@gmail.com
SMTP_FROM_NAME=Sneakers Customizer
```

### Opción B: Brevo
1. Crea cuenta en Brevo.
2. Genera credenciales SMTP desde el panel.
3. Configura `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL`, `SMTP_FROM_NAME`.

Ejemplo típico:

```env
SMTP_HOST=smtp-relay.brevo.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=tu_usuario_smtp_brevo
SMTP_PASS=tu_password_smtp_brevo
SMTP_FROM_EMAIL=correo_verificado@tu-dominio.com
SMTP_FROM_NAME=Sneakers Customizer
```

### Opción C: Resend (SMTP)
1. Crea cuenta en Resend.
2. Habilita SMTP y genera usuario/contraseña SMTP.
3. Usa en `.env` el host, puerto y credenciales que entrega Resend.

### Configuración del enlace de restablecimiento
```env
FRONTEND_URL=http://localhost:5173
FRONTEND_RESET_PATH=/restablecer
```
El correo enviará un enlace con formato:
`FRONTEND_URL + FRONTEND_RESET_PATH + ?token=...`

### Comportamiento de respaldo si no configuras SMTP
- El endpoint **no falla**.
- Responde mensaje genérico por seguridad (`Si el correo existe...`).
- Registra el enlace en consola con advertencia de SMTP no configurado.
- En entorno no productivo retorna `tokenDesarrollo` para pruebas locales sin correo.

### Variables por sesión en CMD (sin editar `.env`)
Si quieres probar rápido en una sesión de CMD:

```cmd
set SMTP_HOST=smtp.gmail.com
set SMTP_PORT=587
set SMTP_SECURE=false
set SMTP_USER=tu_correo@gmail.com
set SMTP_PASS=tu_app_password
set SMTP_FROM_EMAIL=tu_correo@gmail.com
set SMTP_FROM_NAME=Sneakers Customizer
set FRONTEND_URL=http://localhost:5173
set FRONTEND_RESET_PATH=/restablecer
npm run dev
```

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
  - `POST /api/auth/forgot-password` genera token y enlace de recuperación.
  - Si SMTP está configurado, envía correo real con asunto, versión texto y HTML en español.
  - Si SMTP no está configurado, entra en fallback seguro (log en consola + `tokenDesarrollo` solo en no-producción).
  - `POST /api/auth/reset-password` usa ese token para establecer nueva contraseña.
  - La respuesta del endpoint de solicitud es genérica para no revelar si el correo existe.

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

Y variables para `baseUrl`, `token`, `designId`, `orderId`, `resetToken`.

## Evidencia de pruebas manuales
Ver archivo:
- `GUIA_PRUEBAS_MANUALES.md`
