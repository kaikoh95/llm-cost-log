import { loadLog } from './logger.js';

export function generateReport(logFile, groupBy = 'model') {
  const log = loadLog(logFile);
  if (log.length === 0) {
    console.log('No usage data yet. Start the proxy and make some API calls!');
    return;
  }

  const groups = {};
  for (const entry of log) {
    let key;
    switch (groupBy) {
      case 'task': key = entry.task; break;
      case 'day': key = entry.timestamp?.slice(0, 10); break;
      default: key = entry.model;
    }
    if (!groups[key]) groups[key] = { calls: 0, prompt_tokens: 0, completion_tokens: 0, cost: 0 };
    const g = groups[key];
    g.calls++;
    g.prompt_tokens += entry.prompt_tokens;
    g.completion_tokens += entry.completion_tokens;
    g.cost += entry.cost_usd;
  }

  console.log(`\n📊 LLM Cost Report (grouped by ${groupBy})\n`);
  console.log(`${'Group'.padEnd(30)} ${'Calls'.padStart(6)} ${'In Tok'.padStart(10)} ${'Out Tok'.padStart(10)} ${'Cost'.padStart(10)}`);
  console.log('─'.repeat(70));

  let totalCost = 0;
  for (const [key, g] of Object.entries(groups).sort((a, b) => b[1].cost - a[1].cost)) {
    console.log(`${key.padEnd(30)} ${String(g.calls).padStart(6)} ${String(g.prompt_tokens).padStart(10)} ${String(g.completion_tokens).padStart(10)} ${('$' + g.cost.toFixed(4)).padStart(10)}`);
    totalCost += g.cost;
  }

  console.log('─'.repeat(70));
  console.log(`${'TOTAL'.padEnd(30)} ${String(log.length).padStart(6)} ${' '.repeat(10)} ${' '.repeat(10)} ${('$' + totalCost.toFixed(4)).padStart(10)}`);
}
