<div align="center">

<img src="./assets/banner.svg" alt="Brand Variant Studio — Typography, Color, WCAG/APCA & Design Tokens" width="100%" />

<br />

[![CI](https://img.shields.io/github/actions/workflow/status/beydah/brand-variant-studio/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/beydah/brand-variant-studio/actions/workflows/ci.yml)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-09090b?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![WebMCP + MCP](https://img.shields.io/badge/WebMCP%20%2B%20MCP-5%20tools-ec4899?style=flat-square)](./AGENT_TOOLS.md)
[![Design Tokens](https://img.shields.io/badge/tokens-Tailwind%20v4%20%C2%B7%20DTCG%20%C2%B7%20SVG-22c55e?style=flat-square)](#design-token-exports)
[![License: MIT](https://img.shields.io/badge/license-MIT-eab308?style=flat-square)](../LICENSE)
[![Release](https://img.shields.io/github/v/release/beydah/brand-variant-studio?style=flat-square)](https://github.com/beydah/brand-variant-studio/releases)

<p>
  <strong>Explore 100 brand typography &amp; color directions in seconds — right in your browser.</strong><br />
  Compare side by side with live <strong>WCAG 2.2 + APCA Lc</strong> contrast scoring, export <strong>Tailwind CSS v4 <code>@theme</code></strong>, <strong>CSS Variables</strong>, <strong>W3C DTCG JSON</strong>, or <strong>SVG wordmark cards</strong>, and connect AI agents via <strong>WebMCP</strong> or the live remote <strong><code>/api/mcp</code></strong> server.
</p>

<p>
  <a href="https://brand.beydahsaglam.com/"><strong>Open Live Studio</strong></a> &nbsp;·&nbsp;
  <a href="#set-up-with-an-ai-agent">AI Agent &amp; MCP</a> &nbsp;·&nbsp;
  <a href="#design-token-exports">Token Exports</a> &nbsp;·&nbsp;
  <a href="#quickstart">Quickstart</a> &nbsp;·&nbsp;
  <a href="#documentation">Docs</a>
</p>

</div>

---

<p align="center">
  <img src="./assets/studio-demo.gif" alt="Brand Variant Studio walkthrough showing generation, comparison, and saved shortlist" width="100%" />
</p>

---

## Set up with an AI Agent

Paste this prompt into **Claude Code**, **Codex**, **Cursor**, **Antigravity**, or **OpenBot** to run locally or call the studio's remote MCP server directly:

```text
Inspect https://github.com/beydah/brand-variant-studio:
1. Run `npm ci && npm run lint && npm test && npm run typecheck` to verify all 5 test suites and the MCP endpoint locally.
2. Start the studio with `npm run dev` (http://localhost:3000) — no environment variables required.
3. Or call the live Streamable HTTP MCP server at https://brand.beydahsaglam.com/api/mcp (`list_filters`, `preview_variants`, `compare_variants`, `export_tokens`) to generate brand directions and output a ready-to-paste Tailwind v4 `@theme` or W3C DTCG JSON token file for my project.
```

---

## From Name to Production Tokens

| Stage | What You Can Do |
| :--- | :--- |
| **1. Explore (100 Directions)** | Enter a brand name and generate 100 typography + palette directions across 5 curated font categories (`Sans Serif`, `Serif`, `Display`, `Tech/Mono`, `Elegant`) and 6 color moods. |
| **2. Contrast Audit (WCAG + APCA)** | Inspect live **WCAG 2.2 ratio & grade (`AAA` / `AA` / `AA Large`)** alongside **APCA perceptual lightness contrast (`Lc`)** as you tweak colors or swap foreground/background. |
| **3. Compare Side by Side** | Pin any two candidates into the comparison view to evaluate readability, polarity, and visual tone side by side. |
| **4. Export Design Tokens** | Copy **Tailwind CSS v4 `@theme`**, **CSS Custom Properties**, **W3C DTCG JSON** (Figma Tokens Studio / Style Dictionary ready), or download a crisp **1200×630 SVG brand card**. |
| **5. Local-First Projects** | Save multiple brand shortlists locally in browser **IndexedDB** with collision-safe JSON backup export/import. Supports **English & Turkish** and **Light / Dark** modes. |

---

## Design Token Exports

Every variant in the gallery, comparison modal, or MCP `export_tokens` tool exports clean, zero-dependency code:

```css
@import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap");
@import "tailwindcss";

/* Brand Variant Studio · Acme Studio · WCAG 19.56:1 (AAA) · APCA Lc -106.2 */
@theme {
  --font-brand: "Space Grotesk", sans-serif;
  --font-weight-brand: 700;
  --color-brand-surface: #09090b;
  --color-brand-ink: #fafafa;
  --tracking-brand: 0em;
}
```

---

## Quickstart

Requires **Node.js 24** (or >= 20.9.0) and npm. Runs with **zero environment variables**.

```bash
git clone https://github.com/beydah/brand-variant-studio.git
cd brand-variant-studio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# Run the full CI verification suite
npm run lint
npm test
npm run typecheck
npm run build
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbeydah%2Fbrand-variant-studio)

---

## Documentation

| Document | Purpose |
| :--- | :--- |
| [docs/README.md](./README.md) | Studio overview, walkthrough, AI Agent prompt, token export examples, and quickstart |
| [docs/ARCHITECTURE.md](./ARCHITECTURE.md) | Next.js 16 runtime, source map, IndexedDB storage contract, WCAG/APCA & token engine |
| [docs/AGENT_TOOLS.md](./AGENT_TOOLS.md) | Browser WebMCP, remote `/api/mcp` Streamable HTTP tools (`export_tokens` included), and discovery cards |
| [docs/SECURITY.md](./SECURITY.md) | Client-only storage privacy, SVG escaping, MCP origin/size boundaries, and reporting |
| [docs/CONTRIBUTING.md](./CONTRIBUTING.md) | Development workflow, 5-suite test checks, and release changelog |

---

<div align="center">
  <sub>MIT License · Next.js 16 · Tailwind CSS v4 · WebMCP + Remote MCP.<br />If Brand Variant Studio helped you land your next brand direction, a ⭐ star helps more builders discover it.</sub>
</div>
