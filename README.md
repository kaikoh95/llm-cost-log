# llm-cost-log 💰

Lightweight OpenAI-compatible proxy that tracks token usage and costs.

## Usage

```bash
# Start the proxy
node src/index.js start --port 8989

# Point your app at the proxy
export OPENAI_BASE_URL=http://localhost:8989/v1

# View cost report
node src/index.js report
node src/index.js report --group task
node src/index.js report --group day
```

## Features

- Transparent proxy — works with any OpenAI-compatible client
- Logs token usage per request to a JSON file
- Built-in pricing for GPT-4o, Claude, DeepSeek, and more
- Group reports by model, task (via `x-task-id` header), or day
- Zero dependencies

## How It Works

1. Proxy intercepts `/chat/completions` requests
2. Forwards to the real API and captures `usage` from responses
3. Calculates cost using built-in pricing tables
4. Appends to a local JSON log file

## License

MIT
