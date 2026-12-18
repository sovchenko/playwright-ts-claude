import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Playwright TS tests',
  output: './allure-report',
  historyPath: './allure-history.jsonl',
  plugins: {
    awesome: {
      options: {
        reportName: 'Playwright TS tests',
        singleFile: false,
      },
    },
  },
});
