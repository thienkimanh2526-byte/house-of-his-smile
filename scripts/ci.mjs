import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('build-output');
const REPORT_OUT = path.join(OUT, 'report');
const SITE_OUT = path.join(OUT, 'site');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(REPORT_OUT, { recursive: true });

function sanitizeText(raw) {
  if (!raw) return '';
  let text = String(raw);
  // Strip ANSI escape sequences
  text = text.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
  // Replace workspace path and runner home
  const cwd = process.cwd();
  if (cwd) {
    text = text.split(cwd).join('.');
  }
  text = text.replace(/\/home\/runner\/work\/[^/\s]+\/[^/\s]+/g, '.');
  text = text.replace(/\/home\/runner/g, '~');
  // Redact tokens, auth headers, secrets, and emails
  text = text.replace(/gh[pousr]_[A-Za-z0-9]{20,}/g, '[REDACTED]');
  text = text.replace(/github_pat_[A-Za-z0-9_]{20,}/g, '[REDACTED]');
  text = text.replace(/x-access-token:[^@\s]+/g, 'x-access-token:[REDACTED]');
  text = text.replace(/\b(basic|bearer)\s+[A-Za-z0-9+/=._~-]{8,}/gi, '$1 [REDACTED]');
  text = text.replace(/(extraheader\s*[=:]?\s*).*$/gim, '$1[REDACTED]');
  text = text.replace(/(token|secret|password|passwd|api[_-]?key|authorization)\s*[=:]\s*\S+/gi, '$1=[REDACTED]');
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]');
  return text;
}

function tailLines(text, maxLines) {
  const clean = sanitizeText(text).trim();
  if (!clean) return '';
  const lines = clean.split(/\r?\n/);
  if (lines.length <= maxLines) return lines.join('\n');
  return lines.slice(lines.length - maxLines).join('\n');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function runStep(cmd, args) {
  const started = Date.now();
  const res = spawnSync(cmd, args, {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    env: {
      ...process.env,
      CI: 'true',
      FORCE_COLOR: '0',
      NO_COLOR: '1',
    },
  });
  const durationMs = Date.now() - started;
  const combined = [res.stdout || '', res.stderr || '', res.error ? String(res.error.message || res.error) : '']
    .filter(Boolean)
    .join('\n');
  const passed = res.status === 0 && !res.error;
  return {
    passed,
    durationMs,
    output: combined,
  };
}

function bin(name) {
  return path.join(process.cwd(), 'node_modules', '.bin', name);
}

function buildReportHtml(statusObj, hasLockArtifact) {
  const overallBadge = statusObj.ok
    ? '<span class="badge pass">THÀNH CÔNG / PASSED</span>'
    : '<span class="badge fail">THẤT BẠI / FAILED</span>';

  const lockLabel =
    statusObj.lockfile === 'repo'
      ? 'Sử dụng package-lock.json từ kho'
      : 'Tạo tạm trên GitHub (chưa có trong kho)';

  const warningBlock =
    statusObj.warnings && statusObj.warnings.length > 0
      ? `<div class="warn-box">${statusObj.warnings
          .map((w) => `<p>${escapeHtml(w)}</p>`)
          .join('')}${
          hasLockArtifact
            ? '<p><a href="./package-lock.json" download="package-lock.json">Tải về package-lock.json</a></p>'
            : ''
        }</div>`
      : '';

  const rows = statusObj.steps
    .map((s) => {
      const badgeClass =
        s.status === 'passed' ? 'pass' : s.status === 'failed' ? 'fail' : 'skip';
      const excerptBlock = s.excerpt
        ? `<pre class="log">${escapeHtml(s.excerpt)}</pre>`
        : '';
      return `
        <section class="step">
          <div class="step-head">
            <strong>${escapeHtml(s.label)}</strong>
            <span class="meta">
              <span class="badge ${badgeClass}">${escapeHtml(s.status.toUpperCase())}</span>
              <span>${escapeHtml(String(s.durationMs))} ms</span>
            </span>
          </div>
          ${excerptBlock}
        </section>`;
    })
    .join('\n');

  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex" />
  <title>Build Report — The House of His Smile</title>
  <style>
    body { margin: 0; padding: 24px; background: #07060a; color: #e8e0d8; font-family: system-ui, -apple-system, sans-serif; line-height: 1.5; }
    .wrap { max-width: 860px; margin: 0 auto; }
    header { background: #15121a; border: 1px solid #2a1838; border-radius: 12px; padding: 20px; margin-bottom: 16px; }
    h1 { margin: 0 0 8px; font-size: 20px; font-weight: 600; }
    .notice { font-size: 13px; color: #e8b86a; margin: 8px 0 0; }
    .meta-row { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; color: #8f8796; margin-top: 10px; }
    .warn-box { background: #261b12; border: 1px solid #e8b86a; border-radius: 10px; padding: 14px 16px; margin-bottom: 14px; font-size: 13px; color: #f3d7a2; }
    .warn-box p { margin: 4px 0; }
    .step { background: #15121a; border: 1px solid #2a1838; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; }
    .step-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
    .meta { display: flex; align-items: center; gap: 10px; font-size: 12px; color: #8f8796; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; }
    .badge.pass { background: #163322; color: #7ee2a8; border: 1px solid #2a6642; }
    .badge.fail { background: #3f1420; color: #f59aa9; border: 1px solid #7a2236; }
    .badge.skip { background: #22202a; color: #8f8796; border: 1px solid #3c384a; }
    .log { margin: 12px 0 0; padding: 12px; background: #07060a; border: 1px solid #2a1838; border-radius: 8px; overflow-x: auto; font-size: 12px; color: #e8e0d8; white-space: pre-wrap; word-break: break-word; }
    footer { margin-top: 18px; font-size: 13px; color: #8f8796; }
    a { color: #e8b86a; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="step-head">
        <h1>Báo cáo dựng tự động / Public Build Report</h1>
        ${overallBadge}
      </div>
      <div class="meta-row">
        <span>Commit: <code>${escapeHtml(statusObj.commit)}</code></span>
        <span>Run: #${escapeHtml(statusObj.runNumber)}</span>
        <span>Lockfile: ${escapeHtml(lockLabel)}</span>
        <span>Finished: ${escapeHtml(statusObj.finishedAt)}</span>
      </div>
      <p class="notice">Trang này công khai — không chứa thông tin nhạy cảm / This page is public and contains no sensitive information.</p>
    </header>
    ${warningBlock}
    ${rows}
    <footer>
      <a href="../">Quay lại trò chơi / Back to game</a> · <a href="./status.json">status.json</a>
    </footer>
  </div>
</body>
</html>
`;
}

const hasLock = fs.existsSync(path.resolve('package-lock.json'));
const definitions = [];
if (!hasLock) {
  definitions.push({
    id: 'lockfile',
    label: '0. Tạo package-lock.json trên máy chủ GitHub (không chạy script)',
    cmd: 'npm',
    args: ['install', '--package-lock-only', '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel=error'],
  });
}
definitions.push(
  { id: 'install', label: '1. Cài đặt gói theo lockfile (npm ci)', cmd: 'npm', args: ['ci', '--no-audit', '--no-fund', '--loglevel=error'] },
  { id: 'typecheck', label: '2. Kiểm tra kiểu TypeScript (tsc)', cmd: bin('tsc'), args: ['--noEmit', '-p', 'tsconfig.json'] },
  { id: 'test', label: '3. Kiểm thử tự động (vitest)', cmd: bin('vitest'), args: ['run'] },
  { id: 'build', label: '4. Đóng gói sản phẩm (vite build)', cmd: bin('vite'), args: ['build'] }
);

const commit = (process.env.GITHUB_SHA || '').slice(0, 7) || 'local';
const runNumber = String(process.env.GITHUB_RUN_NUMBER || '0');
const steps = [];
const warnings = [];
if (!hasLock) {
  warnings.push(
    'Kho chưa có package-lock.json. Tệp đã được tạo trên máy chủ GitHub — tải ./package-lock.json, xem lại, lưu vào game\\ và tải lên thư mục gốc của kho. Các lần dựng sau sẽ dùng npm ci với tệp đã cam kết.'
  );
}

let blockedInstall = false;
let hasLockArtifact = false;

try {
  for (const def of definitions) {
    if (blockedInstall) {
      steps.push({
        id: def.id,
        label: def.label,
        status: 'skipped',
        durationMs: 0,
        excerpt: '',
      });
      continue;
    }

    const result = runStep(def.cmd, def.args);
    const status = result.passed ? 'passed' : 'failed';

    if ((def.id === 'lockfile' || def.id === 'install') && !result.passed) {
      blockedInstall = true;
    }

    if (def.id === 'lockfile' && result.passed && fs.existsSync(path.resolve('package-lock.json'))) {
      fs.copyFileSync(path.resolve('package-lock.json'), path.join(REPORT_OUT, 'package-lock.json'));
      hasLockArtifact = true;
    }

    let excerpt = '';
    if (!result.passed) {
      excerpt = tailLines(result.output, 150);
    } else if (def.id === 'test') {
      excerpt = tailLines(result.output, 25);
    }

    steps.push({
      id: def.id,
      label: def.label,
      status,
      durationMs: result.durationMs,
      excerpt,
    });
  }
} catch (err) {
  steps.push({
    id: 'runner',
    label: 'CI Runner Error',
    status: 'failed',
    durationMs: 0,
    excerpt: sanitizeText(err && err.stack ? err.stack : String(err)),
  });
}

const ok = steps.length === definitions.length && steps.every((s) => s.status === 'passed');

if (ok && fs.existsSync(path.resolve('dist', 'index.html'))) {
  fs.cpSync(path.resolve('dist'), SITE_OUT, { recursive: true });
}

const statusObj = {
  ok,
  commit,
  runNumber,
  finishedAt: new Date().toISOString(),
  lockfile: hasLock ? 'repo' : 'generated',
  warnings,
  steps,
};

fs.mkdirSync(REPORT_OUT, { recursive: true });
fs.writeFileSync(path.join(REPORT_OUT, 'status.json'), JSON.stringify(statusObj, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(REPORT_OUT, 'report.html'), buildReportHtml(statusObj, hasLockArtifact), 'utf8');

if (!ok) {
  process.exitCode = 1;
}
