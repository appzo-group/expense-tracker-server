import { Application } from 'express';
import request from 'supertest';

import app from '../src/app';

describe('Health Check Endpoint', () => {
  it('GET /health returns 200 with status ok and dynamic ISO timestamp', async () => {
    const before = new Date();
    const res = await request(app as Application).get('/health');
    const after = new Date();

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);

    // Verify response body contains ONLY status and timestamp
    expect(Object.keys(res.body).sort()).toEqual(['status', 'timestamp']);
    expect(res.body.status).toBe('ok');

    const timestampDate = new Date(res.body.timestamp);
    expect(!isNaN(timestampDate.getTime())).toBe(true);
    expect(res.body.timestamp).toBe(timestampDate.toISOString());
    expect(timestampDate.getTime()).toBeGreaterThanOrEqual(before.getTime() - 1000);
    expect(timestampDate.getTime()).toBeLessThanOrEqual(after.getTime() + 1000);
  });
});
