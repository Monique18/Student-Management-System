import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  //set up for swagger
  const config = new DocumentBuilder()
  .setTitle('Student-Management-system API')
  .setDescription( 'API documentation for my student management system application')
  .setVersion('1.0')
  .build()

  const document = SwaggerModule.createDocument(app,config);
  SwaggerModule.setup('api',app,document)


  app.enableCors();    // connects the frontend to the backend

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
