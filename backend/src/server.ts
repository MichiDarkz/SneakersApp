import { app } from './app';
import { env } from './config/env';

app.listen(env.port, () => {
  console.log(`Backend ejecutándose en http://localhost:${env.port}`);
  console.log(`Swagger disponible en http://localhost:${env.port}/api-docs`);
});
