# Security Policy

## Data Handling & Privacy

1. **Client-Side Storage Only:** User projects, brand names, and favorite variants live exclusively in browser IndexedDB on the user's device. No account, database, or server-side tracking stores user projects.
2. **Stateless Remote MCP:** `/api/mcp` processes caller-supplied JSON payloads in memory without persistence, rejects bodies over `32 KiB`, enforces `application/json`, validates `Origin` headers against `https://brand.beydahsaglam.com` (and localhost in development), and blocks browser-only mutation tools (`add_favorite`).
3. **Strict Input & Output Escaping:** All imported JSON backups and MCP tool inputs validate font families, hex colors (`#RGB` / `#RRGGBB`), and style fields against strict allowlists. Generated SVG brand cards XML-escape all user strings (`&`, `<`, `>`, `"`, `'`) to prevent SVG/XSS injection.
4. **External Requests:** Preview typography stylesheets are fetched directly by the browser from `https://fonts.googleapis.com`.

## Reporting a Vulnerability

Please report security issues privately through GitHub Security Advisories on `beydah/brand-variant-studio` before public disclosure.
