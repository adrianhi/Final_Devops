const request = require('supertest');
const app = require('../src/app');

describe('Aplicacion web Hola Mundo', () => {
  test('GET / debe responder 200 con HTML que contiene Hola Mundo', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.headers['content-type']).toMatch(/text\/html/);
    expect(response.text).toContain('Hola Mundo');
  });

  test('GET /api/hello debe responder 200 con JSON Hola Mundo', async () => {
    const response = await request(app).get('/api/hello');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      message: 'Hola Mundo',
      status: 'ok'
    });
  });

  test('GET /health debe responder 200 con estado healthy', async () => {
    const response = await request(app).get('/health');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      status: 'healthy'
    });
  });

  test('GET /ruta-inexistente debe responder 404', async () => {
    const response = await request(app).get('/ruta-inexistente');

    expect(response.statusCode).toBe(404);
  });
});
