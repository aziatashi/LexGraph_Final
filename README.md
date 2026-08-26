# LEXGRAPH — Frontend

Brutalist-editorial frontend for LexGraph, an Indian legal AI research tool that parses
The Gazette of India (249 pages) into a verified Neo4j knowledge graph you can query.

Built to the page pack in [`docs/lexgraph-stitch-page-pack.md`](docs/lexgraph-stitch-page-pack.md).

## Run it

No build step. Open `index.html`, or serve the folder:

```bash
npx serve .        # or: python -m http.server
```

Tailwind comes from the CDN, Inter and Material Symbols from Google Fonts.

## Pages

| File | Page |
|---|---|
| `index.html` | Landing — hero, persona pills, example verdict + stamped source document |
| `login.html` | Login — `ENTER THE ARCHIVE.` |
| `signup.html` | Sign up — includes the role selector |
| `persona.html` | Persona selection — `WHO'S ASKING TODAY?` |
| `dashboard.html` | At-a-glance stats, recent queries, quick actions |
| `upload.html` | Document ingestion — drop zone + the document already on file |
| `pipeline.html` | Knowledge graph build simulation (dark, animated) |
| `explorer.html` | Interactive knowledge graph explorer |
| `chat.html` | Ask a question — answer + live evidence trail |
| `verify.html` | How verification works |
| `history.html` | Query history / saved answers |

## Design system

Every token lives once, in `assets/lex.js`. Pages never define their own Tailwind config —
`test.js` fails the build if one tries.

- **Colors** — primary `#FF0000`, background-light `#E5E5E5`, background-dark `#000000`,
  surface `#FFFFFF`, ink `#000000`, muted `#888888`
- **Type** — Inter. Headings `font-black uppercase tracking-tighter`, body `font-medium`,
  data labels uppercase with wide tracking
- **Shape** — `border-radius: 0` everywhere. 2px borders, 4px for emphasis
- **Depth** — hard offset shadows, never blurred: `shadow-[16px_16px_0px_0px_#000000]`,
  `shadow-[-16px_16px_0px_0px_#FF0000]`. Document/hero cards carry a slight rotation;
  data cards stay level
- **Chrome** — fixed logo top-left, rotated vertical SEARCH rail on the far-left edge,
  thin footer status strip (`SYSTEM_STATUS` / `DOCUMENTS_INDEXED` / `LAST_UPDATE` /
  `VERIFICATION_NODE`). Injected by `assets/lex.js` on every page, so it cannot drift

## Interactive bits

- **Left SEARCH rail** — global query input; submitting routes to `chat.html?q=…` and records the query
- **Persona** — persisted in `localStorage` (`lex.persona`); drives the top-right badge and the
  answer variant on `chat.html` (LAWYER / STUDENT / CITIZEN / MSME each get different copy)
- **Pipeline** — a real JS-driven build: stages advance, the canvas graph writes nodes progressively,
  the log console scrolls, counters count up to 249 / 3,482 / 8,109, then it offers the explorer
- **Explorer** — click a node for its detail panel, filter nodes, zoom and reset
- **INDEX button** (top right) — full page index overlay, for demoing any screen directly

## Test

```bash
node test.js
```

Checks all 11 pages load the shared chrome, every internal link resolves, and no page
redefines the design tokens.

## Data

Content is static demo data — the answers, counters and graph describe § 188 of the
Gazette of India. There is no backend; wire the fetch calls where `chat.html` and
`explorer.html` build their content.
