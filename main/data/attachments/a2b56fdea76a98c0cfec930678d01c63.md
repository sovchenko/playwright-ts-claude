# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/posts.spec.ts >> GET /posts/1 returns a post
- Location: tests/api/posts.spec.ts:4:1

# Error details

```
RequestError: Invalid URL
```

# Test source

```ts
  1 | import { test, expect } from '@playwright/test';
  2 | import { apiClient } from '../../src/api/apiClient.js';
  3 | 
  4 | test('GET /posts/1 returns a post', async () => {
> 5 |   const res = await apiClient.get<{ id: number }>('posts/1');
    |                               ^ RequestError: Invalid URL
  6 |   expect(res.statusCode).toBe(200);
  7 |   expect(res.body.id).toBe(1);
  8 | });
  9 | 
```