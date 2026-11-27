import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import type { AppConfig } from './config/configuration.js';
import { setupApp } from './setup-app.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: false });
  const config = app.get(ConfigService).getOrThrow<AppConfig>('app');

  setupApp(app, config.apiPrefix);
  app.enableCors({ origin: config.corsOrigin });

  if (config.env !== 'production') {
    const document = SwaggerModule.createDocument(
      app,
      new DocumentBuilder().setTitle('NestJS Starter API').setVersion('1.0').build(),
    );
    SwaggerModule.setup('docs', app, document);
  }

  await app.listen(config.port);
  Logger.log(`🚀 Listening on http://localhost:${config.port}/${config.apiPrefix}`, 'Bootstrap');
}

void bootstrap();
