# OpenClaw API List: Focus & Criteria

This repository curates APIs that are productive for use with [OpenClaw](https://openclaw.ai), the open-source, local-first personal AI assistant. OpenClaw runs on your own devices and connects to WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Google Chat, Matrix, and more.

Maintained by [The Operator Vault](https://theoperatorvault.io), a community of 200+ operators building real automations with OpenClaw.

**Start small.** Use the **[curated list (92 APIs)](./OPENCLAW_RECOMMENDED.md)** first. Add more from the full list only when you need something specific.

---

## What is OpenClaw?

- **Multi-channel.** One assistant across WhatsApp, Telegram, Slack, Discord, Google Chat, Signal, iMessage, Microsoft Teams, Matrix, WebChat, and others.
- **Agentic.** It can do things: run shell commands, use the browser, manage files, run cron jobs, call webhooks, and use skills/tools.
- **Skills.** Capabilities are added via skills (AgentSkills-compatible): a folder with `SKILL.md` in `~/.openclaw/workspace/skills/` that teaches the agent when and how to call tools. Skills can use API keys via `skills.entries.<name>.apiKey` or env vars in `openclaw.json`.
- **Tools.** Built-in: browser, canvas, nodes, cron, webhooks, sessions. Custom APIs are typically exposed via skills (HTTP/API calls) or MCP servers.
- **ClawHub.** Public skill registry. Install skills with `clawhub install` / `clawhub sync`.

**Productive APIs** = APIs the OpenClaw agent can actually call to do something: search, book, send, fetch, analyze, automate. Via skills, webhooks, or MCP.

---

## Inclusion Criteria

An API belongs in this list if it is useful for an OpenClaw assistant and meets at least one of:

1. **Callable by a skill.** REST/HTTP API (or Apify-style run) that a skill can invoke with an API key or token.
2. **MCP-compatible.** MCP servers that OpenClaw can connect to directly through its config.
3. **Webhook-friendly.** Can trigger or be triggered by OpenClaw's built-in webhook/cron automation.
4. **Integration-ready.** Calendar, email, messaging, storage, search, or productivity APIs the assistant can use on behalf of the user.

We exclude or deprioritize:

- APIs that are not agent-callable (SDK-only, no HTTP/API surface).
- APIs that are purely for human-only dashboards with no automation use case.
- Duplicate entries unless they offer a distinct integration path.

---

## Category Relevance for OpenClaw

| Category | Relevance | How it ties in |
|----------|-----------|-----------------|
| **MCP Servers** | Direct | First-class integration path. Plug in via config, no skill needed for basic tool exposure. |
| **Automation** | High | Workflows, triggers, webhooks. The agent can start or react to automations via cron and webhook handlers. |
| **Integrations** | High | Calendar, email, messaging, storage. Natural "do this for me" APIs wrapped as skills. |
| **AI** | High | Models and agents the assistant can call. API keys configured in `skills.entries.*.apiKey`. |
| **Agents** | Medium-High | Agent-to-agent or task APIs. Wrap as skills for research, content, jobs, and other delegated work. |
| **Travel** | Medium | Book, search, compare. Ideal for "plan my trip" / "find accommodation" skills. |
| **Jobs** | Medium | Job search, salary data, applications. Useful for "find jobs" monitoring skills. |
| **News** | Medium | Headlines, summaries, feeds. Powers daily briefing and digest skills. |
| **Ecommerce** | Medium | Price monitoring, product search, reviews. Shopping assistant and price tracking skills. |
| **Lead Generation** | Medium | Contact finding, enrichment. Use responsibly with compliance awareness (GDPR, CAN-SPAM). |
| **Social Media** | Medium | Post scheduling, analytics, trend monitoring. Skills for content management and engagement tracking. |
| **Real Estate** | Medium | Property listings, market data. "Find properties" and price monitoring skills. |
| **SEO Tools** | Medium | Keyword research, ranking tracking. SEO workflow and reporting skills. |
| **Videos** | Medium | Transcripts, metadata extraction. "Summarize this video" and channel monitoring skills. |
| **Developer Tools** | Low-Medium | Include only scriptable/HTTP-callable tools useful for an assistant (deploy, docs, code analysis). |
| **Open Source** | Low-Medium | Same as developer tools. Prefer APIs that expose clear "do X" actions. |
| **Business** | Low | Keep if they expose automation/API use cases with actionable endpoints. |
| **Other** | Low | Audit case-by-case. Keep only those that clearly support skills, webhooks, or MCP. |

---

## How to Use This List with OpenClaw

1. **Start with the [curated list](./OPENCLAW_RECOMMENDED.md)** (~100 APIs). MCP servers and key integrations. Pick 2-3, wire them up, then add more as needed.
2. **Or pick from a category** when you know what you want (e.g. [MCP Servers](./MCP-SERVERS-APIS-(131)/), [Integrations](./INTEGRATIONS-APIS-(890)/), [Automation](./AUTOMATION-APIS-(4825)/)).
3. **Create a skill.** In `~/.openclaw/workspace/skills/`, add a folder with a `SKILL.md` that:
   - Describes when the agent should use the API.
   - Declares `metadata.openclaw.primaryEnv` (or `requires.env`) for the API key.
   - Instructs the agent to call your tool (HTTP request to the API).
4. **Configure the key.** In `~/.openclaw/openclaw.json`, under `skills.entries.<skillName>`, set `apiKey` or `env` so the key is injected at runtime.
5. **Optional: Publish to ClawHub.** Share your skill so others can `clawhub install <skill>`.

For **MCP servers**, use OpenClaw's MCP integration to attach the server directly. No skill is required for basic tool exposure.

---

## Links

[OpenClaw](https://openclaw.ai) | [Docs](https://docs.openclaw.ai) | [Skills](https://docs.openclaw.ai/tools/skills) | [ClawHub](https://clawhub.com)

[The Operator Vault](https://theoperatorvault.io) | [Community](https://www.skool.com/operator-vault) | [Free Course](https://theoperatorvault.io/openclaw-course)
