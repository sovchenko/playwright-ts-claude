import { test, expect } from '@playwright/test';
import { apiClient } from '../../src/api/apiClient.js';

test('GET /posts/1 returns a post', async () => {
  const res = await apiClient.get<{ id: number }>('posts/1');
  expect(res.statusCode).toBe(200);
  expect(res.body.id).toBe(1);
});
