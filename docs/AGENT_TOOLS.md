# Agent Tools (WebMCP & Remote MCP)

Brand Variant Studio exposes structured brand exploration and design-token export to AI coding agents through two channels:

1. **Browser WebMCP (`src/features/agents/webmcp.ts`):** Registers tools on `document.modelContext` when running in a WebMCP-enabled browser, with read access to the active IndexedDB project plus the browser-only `add_favorite` action.
2. **Remote Streamable HTTP MCP (`https://brand.beydahsaglam.com/api/mcp`):** Stateless JSON-RPC 2.0 endpoint operating strictly on caller-supplied inputs (never touches any user's browser storage).

## Discovery Manifests

- **Agentic Resource Discovery:** `https://brand.beydahsaglam.com/.well-known/ard.json`
- **MCP Server Card:** `https://brand.beydahsaglam.com/.well-known/mcp-server-card.json`
- **LLM Summary:** `https://brand.beydahsaglam.com/llms.txt`

## Available Tools

| Tool | Scope | Purpose |
| :--- | :--- | :--- |
| `list_filters` | Remote & Browser | List all 5 font categories, font families, and 6 color tones |
| `preview_variants` | Remote & Browser | Generate up to 12 variants with styling & preview text |
| `search_variants` | Remote & Browser | Filter variants by font category, family substring, or favorites (browser) |
| `compare_variants` | Remote & Browser | Compare 2 variants with WCAG 2.2 ratio/grade and APCA `Lc` scores |
| `export_tokens` | Remote & Browser | Export a variant as `tailwind` (v4 `@theme`), `css`, `dtcg` (W3C JSON), or `svg` |
| `add_favorite` | Browser WebMCP only | Save a variant ID to the active browser project's shortlist |

## Runnable Remote MCP Example (`export_tokens`)

```bash
curl -sS https://brand.beydahsaglam.com/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Mcp-Protocol-Version: 2025-11-25' \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "export_tokens",
      "arguments": {
        "brandName": "Acme Studio",
        "format": "tailwind",
        "variant": {
          "id": "v-1",
          "fontFamily": "Space Grotesk",
          "fontCategory": "Display",
          "fontWeight": 700,
          "bgHex": "#09090b",
          "textHex": "#fafafa"
        }
      }
    }
  }'
```

## Protocol & Input Boundaries

- Supported protocol versions: `2026-07-28`, `2025-11-25`, `2025-06-18`, `2025-03-26`.
- `GET /api/mcp` returns `405 Method Not Allowed`; `POST /api/mcp` enforces `application/json`, `32 KiB` body cap, strict schema validation (`additionalProperties: false`), and Origin verification.
