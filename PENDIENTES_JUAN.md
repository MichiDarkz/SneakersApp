# Pendientes para Juan David López

**Proyecto:** Sistema de personalización de sneakers — Caso de Estudio 4
**Curso:** Ingeniería Web 2 — NRC 57-73004 — UNIMINUTO
**Estado:** la parte de Elian (usuarios con Supabase Auth, diseños y pedidos en SQLite, CRUD, reglas de negocio, Swagger y pruebas automatizadas) ya está construida y compila.

Este documento lista lo que falta para cerrar la entrega. Está ordenado para que se pueda avanzar de arriba hacia abajo sin devolverse.

---

## 1. Crear el proyecto en Supabase

Sin esto nada del login funciona, así que es el primer paso.

1. Entrar a https://supabase.com e iniciar sesión o crear la cuenta.
2. Crear un proyecto nuevo y esperar a que termine el aprovisionamiento.
3. Ir a **Settings > API** y copiar dos valores: **Project URL** y **anon public key**.
4. Ir a **Authentication > URL Configuration** y registrar la URL de redirección:
   `http://localhost:5173/restablecer`
5. No usar ni compartir la `service_role key`. Este proyecto no la necesita.

**Entregable:** captura de la pantalla de Settings > API con la URL visible y la clave anon censurada.

---

## 2. Configurar las variables de entorno

Crear los archivos `.env` a partir de los `.env.example` que ya están en el repositorio. Estos archivos no se suben a GitHub.

**`backend/.env`**

```env
PORT=4000
NODE_ENV=development
DATABASE_URL="file:./dev.db"
SUPABASE_URL="https://TU-PROYECTO.supabase.co"
SUPABASE_ANON_KEY="TU_SUPABASE_ANON_KEY"
```

**`frontend/.env`**

```env
VITE_API_URL=http://localhost:4000/api
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_SUPABASE_ANON_KEY
VITE_SUPABASE_RESET_REDIRECT_URL=http://localhost:5173/restablecer
```

**Cuidado:** los dos archivos `.env` deben quedar cubiertos por el `.gitignore` antes de cualquier commit.

---

## 3. Levantar el proyecto en Windows

Desde la raíz del proyecto, en CMD:

```cmd
cd backend
npm install
npx prisma generate
npx prisma migrate deploy
npm run prisma:seed
```

Luego, en dos terminales separadas:

```cmd
cd backend
npm run dev
```

```cmd
cd frontend
npm run dev
```

Backend en `http://localhost:4000`, Swagger en `http://localhost:4000/api-docs`, frontend en `http://localhost:5173`.

---

## 4. Probar los flujos contra el Supabase real

Esta es la parte que no se pudo verificar en el entorno de desarrollo porque no había credenciales. Es la validación más importante que falta.

| Flujo | Qué debe pasar |
|---|---|
| Registro | Se crea el usuario y aparece en **Authentication > Users** de Supabase |
| Login | Entra al dashboard con sesión activa |
| Ruta privada sin sesión | Redirige al login |
| Token inválido o vencido | El backend responde `401` y la sesión se cierra sola |
| Recuperación | Llega el correo de Supabase y el enlace abre `/restablecer` |
| Nueva contraseña | Permite entrar con la contraseña nueva |
| Logout | Cierra sesión y vuelve al login |

**Entregable:** capturas de cada flujo y de la lista de usuarios en Supabase.

---

## 5. Probar los CRUD y las reglas de negocio

Con sesión iniciada, recorrer en la interfaz y en Postman:

- Crear, consultar, editar y eliminar un diseño.
- Crear, consultar, editar y eliminar un pedido.
- Intentar crear un diseño con precio `0` o negativo y confirmar el rechazo.
- Intentar crear un pedido sobre un diseño inactivo y confirmar el rechazo.
- Intentar eliminar un diseño que tiene pedidos y confirmar el `409`.

**Entregable:** capturas de las respuestas en Postman con los códigos `201`, `400`, `401`, `404` y `409`.

---

## 6. Ejecutar la colección de Postman

1. Importar `sneakers_personalizacion.postman_collection.json`.
2. Cargar el token de Supabase en la variable `token`.
3. Ejecutar la colección completa con el Runner.
4. Guardar el reporte de la ejecución.

**Entregable:** captura del Runner con el resumen de pruebas en verde.

---

## 7. Crear el repositorio en GitHub y subir el proyecto

El repositorio local ya existe y tiene commits. Falta el remoto.

1. Crear el repositorio vacío en GitHub, sin README ni `.gitignore`, para no generar conflictos.
2. Desde la raíz del proyecto, en CMD:

```cmd
git remote add origin https://github.com/TU-USUARIO/sneaker_customizer.git
git branch -M main
git push -u origin main
```

3. Verificar en GitHub que no se subió ningún archivo `.env` ni la base de datos `dev.db`.

**Advertencia:** no usar `git reset --hard` ni `git clean -fd` en este punto. Borrarían el trabajo local que todavía no está en el remoto.

**Entregable:** enlace público del repositorio y captura de la lista de archivos en la raíz.

---

## 8. Redactar el informe de entrega

El informe lo hace Juan. Debe cubrir, como mínimo:

- Portada con integrantes, NRC, docente y fecha.
- Descripción del caso 4 y alcance elegido.
- Arquitectura: React + Vite en frontend, Express 5 + TypeScript en backend, Supabase Auth para usuarios, SQLite con Prisma para diseños y pedidos.
- Modelo de datos con el diagrama entidad-relación de Diseño y Pedido y la relación uno a muchos.
- Tabla de endpoints con método, ruta, protección y códigos de respuesta.
- Reglas de negocio implementadas y dónde se validan.
- Flujo de autenticación con Supabase y verificación del token en el backend.
- Evidencias: capturas de Swagger, Postman, pruebas automatizadas y pantallas de la aplicación.
- Instrucciones de ejecución tomadas del `README.md`.
- Conclusiones y limitaciones.

**Limitación que debe quedar escrita:** la validación contra un proyecto Supabase real la hizo el equipo al configurar sus credenciales, no viene verificada desde el entorno de desarrollo.

---

## 9. Preparar la sustentación

- Repasar el recorrido completo: registro, login, CRUD de diseños, CRUD de pedidos, regla del `409`.
- Tener a mano la salida de `npm test` en el backend.
- Saber explicar por qué los usuarios están en Supabase y los datos de negocio en SQLite.
- Tener el Swagger abierto para mostrar los endpoints en vivo.

---

## Resumen de responsabilidades

| Parte | Responsable | Estado |
|---|---|---|
| Usuarios con Supabase Auth | Elian | Hecho en código |
| Diseños y pedidos en SQLite | Elian | Hecho en código |
| CRUD, validaciones y reglas de negocio | Elian | Hecho en código |
| Swagger y pruebas automatizadas | Elian | Hecho en código |
| Proyecto en Supabase y credenciales | Juan | Pendiente |
| Pruebas contra Supabase real | Juan | Pendiente |
| Evidencias de Postman y Swagger | Juan | Pendiente |
| Repositorio en GitHub | Juan | Pendiente |
| Informe de entrega | Juan | Pendiente |
| Sustentación | Ambos | Pendiente |
