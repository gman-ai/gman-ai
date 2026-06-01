# Uday Kumar Gandhasiri

Senior engineer · 9 years · builds production AI/ML + real-time data systems at scale

Portfolio: **[udayx.com](https://udayx.com)** · Live demo: **[getmyagentnow.com/demo](https://getmyagentnow.com/demo)** · **[linkedin.com/in/ukg3](https://linkedin.com/in/ukg3)**

---

## What I ship

Production AI/ML platforms end-to-end. LLM systems with RAG and function-calling on Azure OpenAI and Anthropic frontier models. Edge AI on computer vision in production. Anomaly detection on time-series. I built and open-sourced the tooling to monitor them.

## What's running here

### [`@gman-ai/dev`](https://www.npmjs.com/package/@gman-ai/dev) — AI agent observability SDK

Multi-tenant, published on npm (9 releases). Transparent local proxy: set `OPENAI_BASE_URL` to `localhost:9000` and every LLM call, retry, and dollar gets captured with no code changes in the consuming agent. Measured proxy overhead: **+0.216 ms**. Gateway forwards to OpenAI, ships telemetry to Postgres, cockpit renders sessions for audit. RLS-enforced tenant isolation; rate-limited at 100 req/min per IP.

Live cockpit and public sanitized demo at [getmyagentnow.com/demo](https://getmyagentnow.com/demo).

### Trading systems — gex-advisor, paisamaker, market-data-fetcher

Three coordinated real-time projects on a single 200 GB Hetzner Linux VM, IBKR paper trading. 73-feature signal pipeline per tick on a 30s loop, statistical anomaly detection on time-series, dual-lane execution engine with 20+ pre- and post-trade safety gates, 429 concurrent API requests every 30 seconds across 39 tickers, p99 write latency 2 ms. Stdlib only on the ingest path; no message bus, no socket, no HTTP server in the trading lane.

Status writes to [udayx.com/trading](https://udayx.com) via [`gex-cron-runner`](https://github.com/gman-ai/gex-cron-runner).

### social-agent — autonomous content pipeline

TypeScript agent on a GitHub Actions cron (3×/day). Reads commits across my repos, scores relevance via GPT-4o (2-stage gated), drafts content, sends to Discord with Approve/Reject buttons. Every LLM call routes through GMAN. The cron has no Twitter credentials; only a signed Discord interaction (Ed25519 verified) can authorize a post. Human-in-loop enforced at the network boundary, not by convention.

Output at [@gman_ai](https://twitter.com/gman_ai).

## The thesis

GMAN is the observability platform. The trading systems and social-agent are the workloads. I dogfood the platform on real production agents I run myself. The loop closes — and the page at [getmyagentnow.com/demo](https://getmyagentnow.com/demo) shows it running.

## Reach

[udayx.com](https://udayx.com) · [getmyagentnow.com/demo](https://getmyagentnow.com/demo) · [@gman_ai](https://twitter.com/gman_ai) · [linkedin.com/in/ukg3](https://linkedin.com/in/ukg3)
