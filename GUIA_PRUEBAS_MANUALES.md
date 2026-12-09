# Guía breve de pruebas manuales (sustentación)

## 1) Ingreso al sistema
1. Abrir `http://localhost:5173`.
2. Iniciar sesión con `demo@sneakers.com` / `Secreta123`.
3. Validar acceso al Dashboard.

## 2) Seguridad de rutas
1. Cerrar sesión.
2. Intentar abrir manualmente `http://localhost:5173/disenos`.
3. Resultado esperado: redirección al login.

## 3) CRUD de diseños
1. Crear diseño con precio válido (> 0).
2. Editar estilo/colores.
3. Intentar crear diseño con precio 0.
4. Resultado esperado: mensaje de validación.
5. Eliminar un diseño sin pedidos asociados.
6. Resultado esperado: eliminación exitosa.

## 4) Reglas de negocio de pedidos
1. Crear pedido asociado a diseño ACTIVO.
2. Cambiar un diseño a INACTIVO.
3. Intentar crear pedido con ese diseño inactivo.
4. Resultado esperado: rechazo con error de negocio.

## 5) Integridad relacional
1. Crear pedido para un diseño activo.
2. Intentar eliminar ese diseño.
3. Resultado esperado: `409` y sugerencia de desactivarlo.

## 6) Recuperación de contraseña con SMTP real

### 6.1 Preparación
1. Configurar en `backend/.env` las variables SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_EMAIL`, `SMTP_FROM_NAME`) y de frontend (`FRONTEND_URL`, `FRONTEND_RESET_PATH`).
2. Reiniciar backend (`npm run dev`).

### 6.2 Flujo esperado
1. Ir a pantalla **"Recuperar contraseña"** en frontend.
2. Solicitar recuperación para un correo registrado.
3. Revisar bandeja de entrada del correo.
4. Resultado esperado del correo:
   - Asunto claro de recuperación.
   - Cuerpo en texto y HTML en español.
   - Enlace visible a `/restablecer?token=...`.
   - Nota de vigencia del token.
5. Abrir el enlace y restablecer contraseña.
6. Iniciar sesión con la nueva contraseña.

### 6.3 Seguridad esperada
1. Repetir solicitud con un correo no registrado.
2. Resultado esperado: la API responde mensaje genérico igual al de correo registrado.

## 7) Recuperación de contraseña sin SMTP (fallback)
1. Dejar vacías/no configuradas variables SMTP.
2. Solicitar recuperación en frontend.
3. Resultado esperado:
   - API responde éxito con mensaje genérico.
   - En entorno no productivo llega `tokenDesarrollo`.
   - En consola backend aparece log indicando que SMTP no está configurado y se registra enlace temporal.
4. Usar ese token en la pantalla **"Restablecer contraseña"** y verificar login con nueva clave.

## 8) Verificación en Swagger/Postman
1. Abrir `http://localhost:4000/api-docs`.
2. Ejecutar login, copiar Bearer token y probar endpoints protegidos.
3. Probar también colección de Postman incluida en la raíz del proyecto.
