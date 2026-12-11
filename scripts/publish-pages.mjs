import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function runGit(args, options = {}) {
  const res = spawnSync('git', args, {
    cwd: options.cwd || process.cwd(),
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });
  if (res.status !== 0 && !options.allowFail) {
    const detail = [res.stdout, res.stderr].filter(Boolean).join('\n');
    throw new Error(`git ${args.join(' ')} failed (${res.status}): ${detail}`);
  }
  return res;
}

const pagesDir = path.resolve('.pages');
const outDir = path.resolve(process.env.BUILD_OUTPUT_DIR || 'build-output');
const reportSrc = path.join(outDir, 'report');
const siteSrc = path.join(outDir, 'site');
const ciOutcome = process.env.CI_OUTCOME || 'failure';

runGit(['config', 'user.name', 'github-actions[bot]']);
runGit(['config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com']);

if (fs.existsSync(pagesDir)) {
  runGit(['worktree', 'remove', '--force', pagesDir], { allowFail: true });
  fs.rmSync(pagesDir, { recursive: true, force: true });
}

const remoteCheck = runGit(['ls-remote', '--exit-code', '--heads', 'origin', 'gh-pages'], { allowFail: true });
if (remoteCheck.status === 0) {
  runGit(['fetch', '--depth=1', 'origin', 'gh-pages:refs/remotes/origin/gh-pages']);
  runGit(['worktree', 'add', '-B', 'gh-pages', pagesDir, 'origin/gh-pages']);
} else {
  runGit(['worktree', 'add', '--detach', pagesDir]);
  runGit(['checkout', '--orphan', 'gh-pages'], { cwd: pagesDir });
  runGit(['rm', '-rf', '--quiet', '.'], { cwd: pagesDir, allowFail: true });
}

let commitSha7 = (process.env.GITHUB_SHA || '').slice(0, 7) || 'unknown';
let builtAt = new Date().toISOString();
let statusObj = null;
const statusPath = path.join(reportSrc, 'status.json');
if (fs.existsSync(statusPath)) {
  try {
    statusObj = JSON.parse(fs.readFileSync(statusPath, 'utf8'));
    if (statusObj && statusObj.commit) commitSha7 = String(statusObj.commit);
    if (statusObj && statusObj.finishedAt) builtAt = String(statusObj.finishedAt);
  } catch {
    statusObj = null;
  }
}

const siteIndex = path.join(siteSrc, 'index.html');
const shouldPublishSite =
  ciOutcome === 'success' &&
  Boolean(statusObj && statusObj.ok === true) &&
  fs.existsSync(siteIndex);

if (shouldPublishSite) {
  for (const entry of fs.readdirSync(pagesDir)) {
    if (entry === '.git') continue;
    fs.rmSync(path.join(pagesDir, entry), { recursive: true, force: true });
  }
  fs.cpSync(siteSrc, pagesDir, { recursive: true });
  fs.writeFileSync(
    path.join(pagesDir, 'build-info.json'),
    JSON.stringify({ commit: commitSha7, builtAt }, null, 2) + '\n',
    'utf8'
  );
} else {
  // Never overwrite or delete an existing successful game on failure
  if (!fs.existsSync(path.join(pagesDir, 'index.html'))) {
    fs.copyFileSync(path.resolve('scripts', 'pages-placeholder.html'), path.join(pagesDir, 'index.html'));
  }
}

const reportTargetDir = path.join(pagesDir, 'report');
fs.rmSync(reportTargetDir, { recursive: true, force: true });
fs.mkdirSync(reportTargetDir, { recursive: true });

if (fs.existsSync(path.join(reportSrc, 'report.html'))) {
  fs.copyFileSync(path.join(reportSrc, 'report.html'), path.join(reportTargetDir, 'index.html'));
} else {
  fs.writeFileSync(
    path.join(reportTargetDir, 'index.html'),
    '<!doctype html><html lang="vi"><meta charset="utf-8"><title>Build Report</title><body><p>Build failed before report generation.</p></body></html>\n',
    'utf8'
  );
}

if (fs.existsSync(statusPath)) {
  fs.copyFileSync(statusPath, path.join(reportTargetDir, 'status.json'));
} else {
  fs.writeFileSync(
    path.join(reportTargetDir, 'status.json'),
    JSON.stringify({ ok: false, commit: commitSha7, runNumber: '0', finishedAt: builtAt, lockfile: 'unknown', warnings: [], steps: [] }, null, 2) + '\n',
    'utf8'
  );
}

const lockArtifactPath = path.join(reportSrc, 'package-lock.json');
if (fs.existsSync(lockArtifactPath)) {
  fs.copyFileSync(lockArtifactPath, path.join(reportTargetDir, 'package-lock.json'));
}

fs.writeFileSync(path.join(pagesDir, '.nojekyll'), '', 'utf8');

runGit(['add', '-A'], { cwd: pagesDir });
const diffCheck = runGit(['diff', '--cached', '--quiet'], { cwd: pagesDir, allowFail: true });
if (diffCheck.status === 0) {
  console.log('No changes to publish to gh-pages.');
} else {
  runGit(['commit', '-m', `Publish ${commitSha7} (${ciOutcome})`], { cwd: pagesDir });
  runGit(['push', 'origin', 'gh-pages'], { cwd: pagesDir });
}
