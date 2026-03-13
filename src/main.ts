import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitamos CORS por buena costumbre
  app.enableCors();

  // Asignación del puerto dinámico para que Render nos acepte
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
