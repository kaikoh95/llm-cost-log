import { readFileSync, writeFileSync, existsSync } from 'fs';

export function loadLog(file) {
  if (!existsSync(file)) return [];
  return JSON.parse(readFileSync(file, 'utf8'));
}

export function appendLog(file, entry) {
  const log = loadLog(file);
  log.push(entry);
  writeFileSync(file, JSON.stringify(log, null, 2));
}
