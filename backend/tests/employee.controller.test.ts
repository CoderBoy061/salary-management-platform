import request from 'supertest';
import { describe, expect, it } from '@jest/globals';
import { app } from '../src/app';

describe('employee controller validation', () => {
  it('returns 400 for invalid employee payload', async () => {
    const res = await request(app).post('/api/employees').send({ fullName: 'A' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('returns 400 when avg-by-job-title query params are missing', async () => {
    const res = await request(app).get('/api/employees/insights/job-title');
    expect(res.status).toBe(400);
    expect(res.body.error).toContain('country and jobTitle');
  });
});
