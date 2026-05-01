import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Configuración de Validación Global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true, // Transforma los payloads a las instancias de los DTOs
    }),
  );

  // 2. Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('API de Proveedores (SAES)')
    .setDescription('API REST con CRUD de Proveedores y Autenticación JWT')
    .setVersion('1.0')
    .addBearerAuth() // Esto agrega el candadito para el token en Swagger
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // La ruta será localhost:3000/api

  await app.listen(3000);
}
bootstrap();
