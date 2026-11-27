import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { setupApp } from '../src/setup-app.js';

describe('App (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    setupApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health', () => {
    return request(app.getHttpServer())
      .get('/health')
      .expect(200)
      .expect((res) => expect(res.body.status).toBe('ok'));
  });

  it('runs a users CRUD flow', async () => {
    const server = app.getHttpServer();

    const created = await request(server)
      .post('/api/v1/users')
      .send({ email: 'jane@example.com', name: 'Jane' })
      .expect(201);
    const id: string = created.body.id;

    await request(server).get(`/api/v1/users/${id}`).expect(200);
    await request(server)
      .post('/api/v1/users')
      .send({ email: 'jane@example.com', name: 'Dup' })
      .expect(409);
    await request(server).patch(`/api/v1/users/${id}`).send({ name: 'Janet' }).expect(200);
    await request(server).delete(`/api/v1/users/${id}`).expect(204);
    await request(server).get(`/api/v1/users/${id}`).expect(404);
  });

  it('rejects invalid payloads', () => {
    return request(app.getHttpServer())
      .post('/api/v1/users')
      .send({ email: 'not-an-email', extra: true })
      .expect(400);
  });
});
