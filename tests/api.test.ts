import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/server/app.ts';

describe('API', () => {
  it('reports health', async () => {
    const res = await request(createApp()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptimeSeconds).toBe('number');
  });

  it('starts with no messages', async () => {
    const res = await request(createApp()).get('/api/messages');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('creates and retrieves a message', async () => {
    const app = createApp();
    const created = await request(app)
      .post('/api/messages')
      .send({ author: 'Ada', text: 'First!' });

    expect(created.status).toBe(201);
    expect(created.body.author).toBe('Ada');
    expect(created.body.text).toBe('First!');

    const list = await request(app).get('/api/messages');
    expect(list.body).toHaveLength(1);
    expect(list.body[0].id).toBe(created.body.id);
  });

  it('rejects invalid input with 400', async () => {
    const res = await request(createApp())
      .post('/api/messages')
      .send({ author: '', text: '' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeTruthy();
  });
});
