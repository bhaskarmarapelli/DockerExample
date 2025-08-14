const request = require('supertest');
const app = require('../src/index');

describe('API', () => {
  it('GET /api/health -> ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('GET /api/todos -> list', async () => {
    const res = await request(app).get('/api/todos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /api/todos -> creates', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ text: 'Write tests' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.text).toBe('Write tests');
  });

  it('POST /api/todos -> 400 on bad input', async () => {
    const res = await request(app)
      .post('/api/todos')
      .send({ text: '   ' });
    expect(res.statusCode).toBe(400);
  });
});
