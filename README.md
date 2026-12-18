I build observability for AI agents and the production data systems underneath them, end to end: capture,
privacy, delivery, storage and product. Currently building [GMAN](https://getmyagentnow.com). Portland, OR · [udayx.com](https://udayx.com) · [@gman_ai](https://x.com/gman_ai)

### Building: the GMAN recorder

[`@gman-ai/recorder`](https://www.npmjs.com/package/@gman-ai/recorder) is a flight recorder for coding agents. One
command wires it into Claude Code; every session becomes a structured record of tool calls, model calls, subagents,
failures and cost, with a receipt in your terminal when it ends.

```bash
npx -y @gman-ai/recorder init
```

- **Your code never leaves the machine.** Records are an allowlist of metadata. Prompts, file contents and command
  output are never copied in; repository names are HMAC-hashed before they reach the cloud.
- **It can't break the agent.** Hooks always exit 0 and never write to stdout. A recorder failure is a visible gap in
  the record, never a failed tool call.
- **Nothing lost, nothing counted twice.** A journaled capture path, deterministic event ids, a durable outbox, and
  idempotent sinks: local files, your own Postgres, or GMAN cloud.
- **Gone without a trace.** Uninstall restores your settings files byte for byte.
- **A supply chain you can audit in one sitting.** One bundled file, zero runtime dependencies, no install scripts,
  published with npm provenance through OIDC. There is no npm token to steal.

[Source](https://github.com/getmyagentnow/recorder) · [How it works](https://github.com/getmyagentnow/recorder/blob/main/packages/gman-recorder/ARCHITECTURE.md) · [Why it's built this way](https://github.com/getmyagentnow/recorder/blob/main/packages/gman-recorder/docs/decisions.md)

<table><tr><td valign="top" width="50%">

### Recent releases
<!-- releases starts -->
- [@gman-ai/recorder 0.3.0](https://www.npmjs.com/package/@gman-ai/recorder/v/0.3.0) · 2026-12-17
- [@gman-ai/recorder 0.2.1](https://www.npmjs.com/package/@gman-ai/recorder/v/0.2.1) · 2026-12-17
- [@gman-ai/recorder 0.2.0](https://www.npmjs.com/package/@gman-ai/recorder/v/0.2.0) · 2026-12-08
- [@gman-ai/recorder 0.1.0](https://www.npmjs.com/package/@gman-ai/recorder/v/0.1.0) · 2026-12-07
<!-- releases ends -->

</td><td valign="top" width="50%">

### Shipped in the open
<!-- shipped starts -->
- [recorder: release 0.3.0](https://github.com/getmyagentnow/recorder/pull/17) · recorder · 2026-12-17
- [recorder: release 0.2.1](https://github.com/getmyagentnow/recorder/pull/16) · recorder · 2026-12-17
- [recorder: design decisions doc](https://github.com/getmyagentnow/recorder/pull/15) · recorder · 2026-12-08
- [`last` shows exit codes and whether checks ran after the last edit](https://github.com/getmyagentnow/recorder/pull/14) · recorder · 2026-12-08
- [recorder: release 0.2.0](https://github.com/getmyagentnow/recorder/pull/13) · recorder · 2026-12-08
- [record exit codes, command category and repository ids](https://github.com/getmyagentnow/recorder/pull/12) · recorder · 2026-12-08
- [recorder: `last` receipt and plain doctor output](https://github.com/getmyagentnow/recorder/pull/11) · recorder · 2026-12-08
- [release: wait up to 10 minutes for npm to serve a new version](https://github.com/getmyagentnow/recorder/pull/10) · recorder · 2026-12-07
<!-- shipped ends -->

</td></tr></table>

### Also

- [triage-agent](https://github.com/gman-ai/triage-agent): SecOps triage. Alert in, structured verdict out, with
  citations and MITRE mapping. Plan-gated retrieval, citation validation, a tiered model cascade, and evals.
- [gex-cron-runner](https://github.com/gman-ai/gex-cron-runner): the live options-market rollups behind
  [udayx.com/trading](https://udayx.com/trading), read-only over WAL SQLite, published to the site and Cloudflare R2.
- GMAN cloud: a multi-tenant ingest gateway and the cockpit that turns raw agent activity into a session receipt. When
  a capture defect stalled a 10-hour session, I recovered all 635 events into production with zero loss and zero
  duplicates.

<sub>Releases and merged work above update daily from npm and GitHub.</sub>
