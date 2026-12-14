# Contributing & Changelog

Contributions for typography curation, accessibility algorithms, design-token exporters, MCP tooling, and i18n polish are welcome.

## Development Workflow

Requires **Node.js 24** (`>= 20.9.0`) and npm:

```bash
npm ci
npm run dev
```

Before opening a pull request, run the exact same checks enforced by GitHub Actions CI:

```bash
npm run lint
npm test
npm run typecheck
npm run build
```

Repository layout conventions enforced by `tests/repo-layout.test.mjs`:
- Keep `docs/` limited to 5 uppercase Markdown guides (`README.md`, `ARCHITECTURE.md`, `AGENT_TOOLS.md`, `SECURITY.md`, `CONTRIBUTING.md`) plus `docs/assets/`.
- Keep all test suites in `tests/*.test.mjs` using Node's built-in test runner (`--experimental-strip-types`).
- Update both English (`en`) and Turkish (`tr`) strings in `src/i18n/studio.ts` for any UI text change.

---

## Changelog

### v1.0.0 — 2026-12-14
- **1-Click Design Token Exporter (`src/features/studio/tokens.ts`):** Export any variant as Tailwind CSS v4 `@theme`, `:root` CSS Custom Properties, W3C DTCG JSON, or an XML-safe `1200×630` vector SVG brand card — directly from variant cards, the side-by-side compare modal, or AI agents.
- **Dual Contrast Engine (`src/features/studio/model.ts`):** Added WCAG 2.2 AA/AAA grading (`contrastGrade`) and APCA-W3 perceptual lightness contrast (`apcaContrast` `Lc`) across the UI and MCP `compare_variants`.
- **MCP & WebMCP Expansion (`src/features/agents/tools.ts`):** Added the `export_tokens` tool to both remote `/api/mcp` and browser WebMCP, and updated `.well-known/mcp-server-card.json` and `llms.txt` to v1.0.0.
- **Tests & Docs Standardization:** Expanded `tests/` to 5 test suites, cleaned 7 merged feature branches down to a single `main`, standardized `docs/` to 5 uppercase guides + `docs/assets/`, and refreshed matte carbon visual assets.
