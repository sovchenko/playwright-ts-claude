import got from 'got';
import { config } from '../config.js';

export const apiClient = got.extend({
  prefixUrl: config.apiBaseUrl,
  responseType: 'json',
  throwHttpErrors: false,
  timeout: { request: 15_000 },
  retry: { limit: 1 },
});
