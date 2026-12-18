// Builds an email-friendly HTML summary from Playwright's JSON results.
// Inputs (env): TEST_ENV, REPORT_URL, RUN_URL, RESULTS_FILE (optional), OUTPUT_FILE (optional)
// Writes the HTML file and prints "subject=..." and "passed=true|false" for use in workflows.
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';

const resultsFile = process.env.RESULTS_FILE ?? 'test-results/results.json';
const outputFile = process.env.OUTPUT_FILE ?? 'email-summary.html';
const environment = process.env.TEST_ENV ?? 'n/a';
const reportUrl = process.env.REPORT_URL ?? '';
const runUrl = process.env.RUN_URL ?? '';

const { stats } = JSON.parse(readFileSync(resultsFile, 'utf8'));
const passed = stats.expected;
const failed = stats.unexpected;
const flaky = stats.flaky;
const skipped = stats.skipped;
const total = passed + failed + flaky + skipped;
const executed = total - skipped;
// Flaky tests (passed on retry) count as passed.
const passRate = executed === 0 ? 0 : ((passed + flaky) / executed) * 100;
const ok = failed === 0 && executed > 0;

const formatDuration = (ms) => {
  const s = Math.round(ms / 1000);
  const m = Math.floor(s / 60);
  return m > 0 ? `${m}m ${s % 60}s` : `${s}s`;
};
const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const color = ok ? '#2e7d32' : '#c62828';
const row = (label, value) =>
  `<tr><td style="padding:8px 12px;border-bottom:1px solid #e0e0e0;color:#555">${label}</td>` +
  `<td style="padding:8px 12px;border-bottom:1px solid #e0e0e0;font-weight:600">${value}</td></tr>`;

const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;color:#222">
  <table role="presentation" width="560" align="center" style="background:#fff;border-radius:6px;border-collapse:collapse">
    <tr><td style="background:${color};color:#fff;padding:16px 20px;font-size:18px;font-weight:700;border-radius:6px 6px 0 0">
      Playwright tests ${ok ? 'passed' : 'failed'} &mdash; ${passRate.toFixed(1)}% pass rate
    </td></tr>
    <tr><td style="padding:8px">
      <table role="presentation" width="100%" style="border-collapse:collapse">
        ${row('Environment', esc(environment))}
        ${row('Execution time', formatDuration(stats.duration))}
        ${row('Tests', `${total} total`)}
        ${row('Passed', passed + flaky + (flaky ? ` (${flaky} flaky)` : ''))}
        ${row('Failed', failed)}
        ${row('Skipped', skipped)}
        ${row('Pass rate', `${passRate.toFixed(1)}%`)}
      </table>
    </td></tr>
    <tr><td style="padding:16px 20px">
      ${reportUrl ? `<a href="${esc(reportUrl)}" style="display:inline-block;background:#1565c0;color:#fff;text-decoration:none;padding:10px 16px;border-radius:4px;font-weight:600">Open Allure report</a>` : ''}
      ${runUrl ? `<p style="margin:12px 0 0;font-size:13px"><a href="${esc(runUrl)}">View workflow run</a></p>` : ''}
    </td></tr>
  </table>
</body></html>
`;

writeFileSync(outputFile, html);
const subject = `[${ok ? 'PASS' : 'FAIL'}] Playwright tests - ${environment} - ${passRate.toFixed(1)}% (${total} tests)`;
console.log(`subject=${subject}`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `subject=${subject}\n`);
