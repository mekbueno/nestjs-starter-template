import { INestApplication, ValidationPipe, VersioningType } from '@nestjs/common';
import helmet from 'helmet';

/** Shared bootstrap config — used by main.ts and e2e tests so both behave identically. */
export function setupApp(app: INestApplication, apiPrefix = 'api'): void {
  app.use(helmet());
  app.setGlobalPrefix(apiPrefix, { exclude: ['health'] });
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableShutdownHooks();
}
