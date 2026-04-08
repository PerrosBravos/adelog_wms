import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { json, urlencoded } from 'express';
import * as compression from 'compression';

async function bootstrap() {
  try {
    console.log('Initializing application...');
    const app = await NestFactory.create(AppModule);
    app.use(compression());
    app.use(json({ limit: '500mb' }));
    app.use(urlencoded({ limit: '500mb', extended: true }));
    app.enableCors({ origin: '*' });

    await app.listen(process.env.PORT || 3000, '0.0.0.0');
    const url = await app.getUrl();
    console.log(
      `🚀 Application is running on PORT: ${process.env.PORT || 3000}`,
    );
    console.log(`🚀 Application is running on: ${url}`);
  } catch (error) {
    console.log('🚀 ~ main.ts:16 ~ bootstrap ~ error:', error);
  }
}
bootstrap();
