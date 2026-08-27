# Sherpa Documentation

The documentation site for **sherpa** — the AI Operating System for External Workforce Management. AI agents that run your external workforce program end to end. Built with [Mintlify](https://mintlify.com).

## Structure

- `docs.json` — site config: navigation, theme, branding.
- `index.mdx`, `quickstart.mdx` — top-level getting-started pages.
- `concepts/` — core domain concepts (engagement lifecycle, classification, compliance, suppliers & sourcing, workflows, glossary).
- `guides/` — task-based how-to guides for organization users.
- `suppliers/` — supplier (vendor) portal documentation.
- `ai/` — how Sherpa's AI works (intake agent, classification engine, reclassification, compliance evaluation).
- `architecture/` — technical foundations (security & multi-tenancy, workflow engine, background jobs, data model).
- `api-reference/` — API overview, authentication, and endpoints auto-generated from `api-reference/openapi.json`.

The `openapi.json` is copied from the `sherpa-app` monorepo; regenerate it there (`bun generate:api`) and re-copy when the API changes.

## Local development

Install the Mintlify CLI:

```bash
npm i -g mint
```

> **Note:** the Mintlify CLI requires an LTS version of Node (≤ 22). It does not run on Node 25+.

Run the dev server from the repo root (where `docs.json` lives):

```bash
mint dev            # preview at http://localhost:3000
mint broken-links   # validate internal links
```

## Publishing

Changes pushed to the default branch deploy automatically via the Mintlify GitHub app.

## Troubleshooting

- **`mintlify is not supported on node versions 25+`** — switch to Node LTS (e.g. `nvm use 22`).
- **A page 404s** — make sure it's listed in `docs.json` navigation and the path matches the `.mdx` file.
- **CLI out of date** — run `mint update`.
