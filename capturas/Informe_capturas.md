# Capturas verificadas del frontend

Se navegaron las rutas públicas en http://localhost:5173, sin introducir datos ni iniciar sesión. Se verificó visualmente cada PNG guardado: todos muestran el formulario correspondiente completo, sin pantallas en blanco ni errores visibles de la aplicación. Las imágenes capturan toda el área de contenido de la página, sin las barras del navegador ni del sistema operativo.

| Archivo y ruta exacta | Resolución | Contenido confirmado |
|---|---|---|
| `/home/ubuntu/sneaker_customizer/capturas/login.png` | 1440×900 | «Iniciar sesión», campos Correo y Contraseña, botón Ingresar y enlaces de registro y recuperación. |
| `/home/ubuntu/sneaker_customizer/capturas/registro.png` | 1440×900 | «Registro», campos Nombre completo, Correo y Contraseña, botón Registrarme y enlace Ya tengo cuenta. |
| `/home/ubuntu/sneaker_customizer/capturas/recuperar.png` | 1440×900 | «Recuperar contraseña», explicación del envío del enlace, campo Correo, botón Solicitar recuperación y enlaces de navegación. |
| `/home/ubuntu/sneaker_customizer/capturas/restablecer.png` | 1440×900 | «Restablecer contraseña», aviso de abrir el enlace de Supabase, campo Nueva contraseña, botón Actualizar contraseña y enlace Volver al login. El campo y el botón están deshabilitados porque no se abrió un enlace válido de recuperación; es el estado público observado, no un error de carga. |
| `/home/ubuntu/sneaker_customizer/capturas/login_movil.png` | 390×844 | Inicio de sesión adaptado al ancho móvil, con ambos campos, botón y enlaces completamente visibles. |

Las dimensiones y el formato PNG se comprobaron leyendo los cinco archivos. La revisión se limita a la presentación visual: no se probaron los envíos ni la autenticación, y no se accedió a páginas privadas.
