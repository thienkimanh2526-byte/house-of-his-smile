import { scenarios } from './scenarios';

const root = document.getElementById('selftest-root');

if (root) {
  root.innerHTML = '';
  let passed = 0;
  let failed = 0;

  for (let i = 0; i < scenarios.length; i++) {
    const scenario = scenarios[i];
    const row = document.createElement('div');
    row.className = 'p-3 rounded-lg border bg-charcoal';

    try {
      scenario.run();
      passed++;
      row.classList.add('border-emerald-700/60', 'text-emerald-300');
      row.textContent = `PASS — ${scenario.name}`;
    } catch (err) {
      failed++;
      row.classList.add('border-burgundy', 'text-rose-300');
      const msg = err instanceof Error ? err.message : String(err);
      row.textContent = `FAIL — ${scenario.name}: ${msg}`;
    }

    root.appendChild(row);
  }

  const summary = document.createElement('p');
  summary.className = 'pt-3 text-sm font-medium text-candle';
  summary.textContent = `Tổng kết: ${passed} đạt, ${failed} lỗi / ${scenarios.length} kịch bản.`;
  root.appendChild(summary);
}
