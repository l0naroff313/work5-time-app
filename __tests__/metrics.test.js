const request = require('supertest');
const app = require('../app');

describe('GET /metrics', () => {
  test('should return count of requests to /time', async () => {
    app.resetMetrics();

    for (let i = 0; i < 50; i++) {
      await request(app).get('/time');
    }

    const response = await request(app).get('/metrics');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      count: 50
    });
  });
});
