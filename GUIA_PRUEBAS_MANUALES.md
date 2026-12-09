# Guía breve de pruebas manuales (sustentación)

## 0) Preparación
1. Configurar `backend/.env` y `frontend/.env` con variables de Supabase.
2. Verificar en Supabase la URL de redirección: `http://localhost:5173/restablecer`.
3. Levantar backend y frontend.

## 1) Registro con Supabase Auth
1. Ir a `http://localhost:5173/registro`.
2. Registrar usuario nuevo.
3. Resultado esperado:
   - Mensaje de registro exitoso en frontend.
   - Si Supabase exige confirmación, llega correo de verificación.

## 2) Login con Supabase Auth
1. Ir a `http://localhost:5173/login`.
2. Ingresar con usuario válido.
3. Resultado esperado:
   - Redirección al dashboard.
   - Barra superior muestra correo/nombre de sesión activa.

## 3) Seguridad de rutas frontend
1. Cerrar sesión.
2. Intentar abrir `http://localhost:5173/disenos`.
3. Resultado esperado: redirección a login.

## 4) Seguridad de endpoints backend
1. En Postman, llamar `GET /api/designs` sin token.
2. Resultado esperado: `401` token faltante.
3. Repetir con token inválido.
4. Resultado esperado: `401` token inválido o expirado.

## 5) CRUD de diseños
1. Crear diseño con precio válido (> 0).
2. Editar estilo/colores.
3. Intentar crear diseño con precio 0.
4. Resultado esperado: validación `400`.
5. Eliminar diseño sin pedidos asociados.
6. Resultado esperado: eliminación `204`.

## 6) Reglas de negocio de pedidos
1. Crear pedido asociado a diseño ACTIVO.
2. Cambiar un diseño a INACTIVO.
3. Intentar crear pedido con ese diseño inactivo.
4. Resultado esperado: rechazo `409`.

## 7) Integridad relacional
1. Crear pedido para un diseño activo.
2. Intentar eliminar ese diseño.
3. Resultado esperado: `409` con sugerencia de desactivarlo.

## 8) Recuperación de contraseña (Supabase)
1. Ir a `http://localhost:5173/recuperar`.
2. Solicitar recuperación para correo registrado.
3. Revisar correo enviado por Supabase.
4. Abrir enlace recibido (redirige a `/restablecer`).
5. Ingresar nueva contraseña y confirmar.
6. Volver a login e iniciar con nueva contraseña.

## 9) Verificación en Swagger/Postman
1. Abrir `http://localhost:4000/api-docs`.
2. Obtener token desde login del frontend (sesión Supabase).
3. Autorizar Bearer en Swagger o variable `token` en Postman.
4. Probar endpoints protegidos de diseños, pedidos, dashboard y perfil.
