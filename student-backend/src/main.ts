import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.enableCors();

  /*
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist:true,
      forbidNonWhitelisted: true,
    }),
  );
  */

  const port = process.env.APP_PORT ||3000;
  await app.listen(port);

  //logging the application URL to confirm successful startup
  console.log(`This application is running on: {await app.getUrl()}`);
}
bootstrap();
