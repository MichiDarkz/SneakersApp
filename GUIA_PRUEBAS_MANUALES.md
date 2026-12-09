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

## 6) Recuperación de contraseña
1. Ir a pantalla "Recuperar contraseña".
2. Solicitar token para un usuario existente.
3. Copiar `tokenDesarrollo` mostrado en pantalla.
4. Ir a "Restablecer contraseña" y enviar token + nueva clave.
5. Iniciar sesión con la nueva contraseña.

## 7) Verificación en Swagger/Postman
1. Abrir `http://localhost:4000/api-docs`.
2. Ejecutar login, copiar Bearer token y probar endpoints protegidos.
3. Probar también colección de Postman incluida en la raíz del proyecto.
