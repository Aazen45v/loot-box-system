import request from 'supertest';
import { createApp } from '../src/app';

describe('GET /example', () => {
  it('returns a greeting message', async () => {
    const app = createApp();
    const response = await request(app).get('/example');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Hello from the example route' });
  });
});
