# Architecture & Design System

Brand Variant Studio is a local-first **Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Radix UI** workspace for rapid brand typography and color exploration.

## Repository Layout

```text
brand-variant-studio/
├── src/
│   ├── app/
│   │   ├── api/mcp/route.ts         # Stateless Streamable HTTP MCP JSON-RPC endpoint
│   │   ├── layout.tsx, page.tsx     # App Router entry & Geist typography setup
│   │   └── robots.ts, sitemap.ts    # Crawlability & canonical brand.beydahsaglam.com metadata
│   ├── components/ui/               # Minimal Radix/CVA button & input primitives
│   ├── features/
│   │   ├── studio/
│   │   │   ├── model.ts             # Variant generator, WCAG 2.2 ratio/grade & APCA Lc engine
│   │   │   ├── tokens.ts            # Tailwind v4 @theme, CSS vars, W3C DTCG JSON & SVG exporter
│   │   │   ├── storage.ts           # Browser IndexedDB persistence & collision-safe JSON backups
│   │   │   ├── studio.tsx           # Workspace state, progressive gallery, Compare & Token dialogs
│   │   │   ├── variant-card.tsx     # Minimalist card with live swatches, APCA/WCAG & export trigger
│   │   │   └── studio-chrome.tsx    # Header, language/theme switchers & footer
│   │   └── agents/
│   │       ├── tools.ts             # 5 shared MCP tools + browser-only add_favorite
│   │       └── webmcp.ts            # Browser document.modelContext WebMCP registration
│   └── i18n/studio.ts               # Bilingual Turkish (tr) & English (en) strings
├── public/.well-known/              # ard.json & mcp-server-card.json discovery manifests
├── tests/                           # 5 Node test suites (regression, MCP, tokens, contrast, layout)
└── docs/                            # 5 uppercase guides + assets/
```

## Core Technical Contracts

1. **Progressive Font Loading:** Variants render in paginated batches (`INITIAL_PAGE_SIZE = 6`, `PAGE_SIZE = 12` via `IntersectionObserver`) and request only visible Google Fonts families/weights to keep initial CLS and payload minimal.
2. **Dual Contrast Engine (`model.ts`):**
   - **WCAG 2.2:** Relative luminance ratio (`1:1` to `21:1`) graded into `AAA` (`>= 7`), `AA` (`>= 4.5`), `AA Large` (`>= 3`), and `Fail`.
   - **APCA-W3 0.0.98G-4g:** Signed perceptual lightness contrast (`Lc`) accounting for dark-on-light vs. light-on-dark polarity.
3. **Zero-Dependency Token Compiler (`tokens.ts`):** Deterministic formatter producing Tailwind v4 `@theme` CSS, `:root` CSS custom properties, W3C Design Tokens Community Group (DTCG) `$value`/`$type` JSON, and XML-escaped `1200×630` vector SVG wordmark cards.
4. **Local-First IndexedDB Storage (`storage.ts`):** Projects and shortlists remain strictly in browser IndexedDB (`brand-variant-studio` v1 envelope). Imports assign fresh UUIDs on ID collision so existing projects are never overwritten.
5. **Interface Aesthetic:** Quiet editorial light/dark palette built on Geist + Geist Mono, hairline 1px borders, reduced-motion-aware micro-animations, and keyboard-accessible Radix dialogs.
