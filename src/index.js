#!/usr/bin/env node
import { startProxy } from './proxy.js';
import { generateReport } from './report.js';

const cmd = process.argv[2];
const args = process.argv.slice(3);
function getArg(name) { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; }

switch (cmd) {
  case 'start': {
    const port = parseInt(getArg('--port') || '8989', 10);
    const target = getArg('--target') || 'https://api.openai.com';
    const logFile = getArg('--log') || './llm-costs.json';
    startProxy({ port, target, logFile });
    break;
  }
  case 'report': {
    const logFile = getArg('--log') || './llm-costs.json';
    const group = getArg('--group') || 'model';
    generateReport(logFile, group);
    break;
  }
  default:
    console.log(`llm-cost-log — Track your LLM spending

Usage:
  llm-cost-log start [--port 8989] [--target https://api.openai.com] [--log ./llm-costs.json]
  llm-cost-log report [--log ./llm-costs.json] [--group model|task|day]

Set OPENAI_BASE_URL=http://localhost:8989 to route through the proxy.`);
}
