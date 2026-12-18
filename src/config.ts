import dotenv from 'dotenv';
import path from 'node:path';

const ENVIRONMENTS = ['uat', 'preprod'] as const;
export type TestEnv = (typeof ENVIRONMENTS)[number];

// Select the environment with the TEST_ENV variable, e.g. `TEST_ENV=preprod npx playwright test`.
const requested = (process.env.TEST_ENV ?? 'uat').toLowerCase();
if (!ENVIRONMENTS.includes(requested as TestEnv)) {
  throw new Error(`Unknown TEST_ENV "${requested}". Expected one of: ${ENVIRONMENTS.join(', ')}`);
}
export const testEnv = requested as TestEnv;

// Values already set in the shell (e.g. CI secrets) take precedence over the file.
dotenv.config({ path: path.resolve(process.cwd(), 'env', `${testEnv}.env`), quiet: true });

export const config = {
  env: testEnv,
  baseUrl: process.env.BASE_URL ?? 'https://playwright.dev',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  db: {
    server: process.env.DB_SERVER ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 1433),
    database: process.env.DB_NAME ?? 'master',
    user: process.env.DB_USER ?? 'sa',
    password: process.env.DB_PASSWORD ?? '',
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_CERT !== 'false',
  },
};
