// Pricing per 1M tokens (USD) — input / output
export const PRICING = {
  'gpt-4o':             { input: 2.50,  output: 10.00 },
  'gpt-4o-mini':        { input: 0.15,  output: 0.60 },
  'gpt-4-turbo':        { input: 10.00, output: 30.00 },
  'gpt-4':              { input: 30.00, output: 60.00 },
  'gpt-3.5-turbo':      { input: 0.50,  output: 1.50 },
  'claude-sonnet-4-20250514':  { input: 3.00,  output: 15.00 },
  'claude-opus-4-20250514':   { input: 15.00, output: 75.00 },
  'claude-3-haiku':     { input: 0.25,  output: 1.25 },
  'deepseek-chat':      { input: 0.14,  output: 0.28 },
  'deepseek-reasoner':  { input: 0.55,  output: 2.19 },
};

export function getCost(model, inputTokens, outputTokens) {
  // Try exact match, then prefix match
  const key = Object.keys(PRICING).find(k => model.startsWith(k) || model === k);
  if (!key) return { input: 0, output: 0, total: 0, known: false };
  const p = PRICING[key];
  const inputCost = (inputTokens / 1_000_000) * p.input;
  const outputCost = (outputTokens / 1_000_000) * p.output;
  return { input: inputCost, output: outputCost, total: inputCost + outputCost, known: true };
}
