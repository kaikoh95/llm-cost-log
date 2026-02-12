import { createServer } from 'http';
import { appendLog } from './logger.js';
import { getCost } from './pricing.js';

export function startProxy({ port, target, logFile }) {
  const server = createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = Buffer.concat(chunks);

    const url = new URL(req.url, target);
    const headers = { ...req.headers, host: url.host };
    delete headers['content-length'];

    try {
      const resp = await fetch(url.toString(), {
        method: req.method,
        headers,
        body: ['GET', 'HEAD'].includes(req.method) ? undefined : body,
      });

      const respBody = await resp.text();

      // Log if it's a chat completion
      if (req.url.includes('/chat/completions') || req.url.includes('/completions')) {
        try {
          const reqJson = JSON.parse(body.toString());
          const respJson = JSON.parse(respBody);
          const usage = respJson.usage || {};
          const model = respJson.model || reqJson.model || 'unknown';
          const task = req.headers['x-task-id'] || 'default';
          const cost = getCost(model, usage.prompt_tokens || 0, usage.completion_tokens || 0);

          appendLog(logFile, {
            timestamp: new Date().toISOString(),
            model,
            task,
            prompt_tokens: usage.prompt_tokens || 0,
            completion_tokens: usage.completion_tokens || 0,
            total_tokens: usage.total_tokens || 0,
            cost_usd: cost.total,
            pricing_known: cost.known,
          });
        } catch {}
      }

      res.writeHead(resp.status, Object.fromEntries(resp.headers.entries()));
      res.end(respBody);
    } catch (err) {
      res.writeHead(502);
      res.end(JSON.stringify({ error: err.message }));
    }
  });

  server.listen(port, () => {
    console.log(`💰 llm-cost-log proxy running on http://localhost:${port}`);
    console.log(`   Forwarding to: ${target}`);
    console.log(`   Logging to: ${logFile}`);
    console.log(`\nSet OPENAI_BASE_URL=http://localhost:${port}/v1 to start tracking.`);
  });
}
