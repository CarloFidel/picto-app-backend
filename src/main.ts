import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Picto RESTful API')
    .setDescription(
      'API for authentication, pictograms, images, photos, articles, calendars, and visual scheduling in the Picto application.',
    )
    .setVersion('1.0')
    .addTag('auth', 'User registration, login, Google authentication, profile updates, and account deactivation')
    .addTag('photos', 'Photo uploads, user avatars, and photo management')
    .addTag('pictograms')
    .addBearerAuth()
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
