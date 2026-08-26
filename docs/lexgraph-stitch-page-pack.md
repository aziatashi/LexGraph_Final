# LexGraph — Page Map & Google Stitch Prompt Pack

Design system locked from `stitch.zip` ("brutalist editorial"):
- **Colors:** primary `#FF0000`, background-light `#E5E5E5`, background-dark `#000000`, surface `#FFFFFF`, text-ink `#000000`, muted `#888888`
- **Type:** Inter (Helvetica fallback), headings = `font-black uppercase tracking-tighter`, body = `font-medium`, data/labels = uppercase mono-style, tight tracking
- **Shape:** `border-radius: 0` everywhere. Borders are thick — 2px default, 4px for emphasis/cards.
- **Depth:** hard offset shadows, no blur — `shadow-[16px_16px_0px_0px_#000000]` (black) or `shadow-[-16px_16px_0px_0px_#FF0000]` (red), plus slight rotation (`-rotate-1` / `rotate-2`) on "document/card" elements for a stamped-paper feel.
- **Recurring chrome:** fixed logo top-left, rotated vertical "SEARCH" bar pinned to the far left edge (acts as global search/nav rail), thin black footer strip with uppercase mono stats (`SYSTEM_STATUS`, `DOCUMENTS_INDEXED`, `LAST_UPDATE`, `VERIFICATION_NODE`).
- **Persona pills:** `LAWYER / STUDENT / CITIZEN / MSME` — square toggle buttons, black fill when active, red on hover.
- **Stamps/tags:** small uppercase pill/box labels like `VERIFIED`, `OCR ALIGNED`, `§ 188` citation chips — black or red fill, always with a checkmark/relevant icon.

Every prompt below explicitly re-states these tokens so Stitch keeps every page visually identical to the reference screen, not just "similar."

---

## Full Page List (flow order)

**A. Auth**
1. Login
2. Sign Up

**B. Onboarding**
3. Persona Selection ("Choose how you want to browse")
4. Dashboard (At-a-Glance)

**C. Core Pipeline**
5. Document Upload / Ingestion
6. Knowledge Graph Pipeline Simulation (Neo4j build animation)
7. Knowledge Graph Explorer (finished, interactive graph)

**D. Output**
8. Chatbot / Ask-a-Question (with live evidence trail)

**E. Support**
9. How Verification Works (explainer)
10. Query History / Saved Answers (stretch, nice for demo depth)

You already have page 0 (Landing) from the zip — treat it as the aesthetic source of truth; every prompt below tells Stitch to match it.

---

## 1. Login Page

```
Design system: brutalist editorial legal-tech UI. Colors: primary red #FF0000, background #E5E5E5, surface #FFFFFF, ink #000000, muted #888888. Font: Inter, headings font-black uppercase tracking-tighter, 0px border-radius everywhere, thick 2-4px black borders, hard offset drop shadows like shadow-[16px_16px_0px_0px_#000000] (no blur), slight rotation on card elements for a stamped-paper feel.

Build a LOGIN page for "LEXGRAPH", an Indian legal AI research tool.

Layout:
- Fixed top-left LEXGRAPH logo + wordmark (black, bold, uppercase), same as landing page.
- Keep the rotated vertical "SEARCH" bar pinned to the far-left edge, black background, red on focus, exactly like the landing page (persistent global nav rail).
- Centered login card on the #E5E5E5 background: white surface, 4px black border, shadow-[16px_16px_0px_0px_#000000], very slight -1deg rotation.
- Card header: black pill label "ACCESS_TERMINAL" or "SIGN IN", uppercase, small.
- Big black headline: "ENTER THE ARCHIVE." (font-black, uppercase, tight tracking, ~48-56px).
- Form fields: Email, Password — thick 2px black border inputs, square corners, uppercase mono placeholder text, focus state turns border red.
- Primary button: full width, black fill, uppercase bold "AUTHENTICATE", hover inverts to red fill.
- Secondary link below: "NEW HERE? CREATE ACCOUNT →" in red, uppercase, bold.
- Small stamped tag in the corner of the card: "SECURE_NODE" with a lock icon, same visual style as the "VERIFIED" stamp on landing (red or black box, rotated ~8-12deg).
- Footer: same thin black status bar as landing (SYSTEM_STATUS / DOCUMENTS_INDEXED / LAST_UPDATE / VERIFICATION_NODE), full width, mono uppercase text.

Do not add gradients, soft shadows, or rounded corners anywhere.
```

---

## 2. Sign Up Page

```
Design system: same brutalist editorial system as LEXGRAPH login (red #FF0000 / #E5E5E5 / #000000 / #FFFFFF, Inter font-black uppercase headings, 0px radius, thick black borders, hard offset shadows, slight card rotation).

Build a SIGN UP page for LEXGRAPH.

Layout:
- Same fixed logo top-left and rotated left "SEARCH" rail as login.
- Centered card, white surface, 4px border, shadow-[-16px_16px_0px_0px_#FF0000] (red shadow this time, to visually distinguish signup from login), rotate-1deg.
- Headline: "BUILD YOUR CASE FILE." uppercase black.
- Form fields (stacked, thick black-border inputs, red focus ring): Full Name, Email, Password, Confirm Password.
- A "SELECT YOUR ROLE" mini-section INSIDE the form: four square persona toggle buttons — LAWYER / STUDENT / CITIZEN / MSME — same pill styling as the landing page persona selector (black fill when selected, red border hover). This sets their default dashboard view.
- Primary button: black fill "CREATE ACCESS", uppercase bold, hover red.
- Below: "ALREADY VERIFIED? LOG IN →" red link.
- Small print checkbox: "I agree to the Indian Bar Council-aligned usage terms" in muted grey uppercase mono, small.
- Same black mono footer status bar as other pages.

No rounded corners, no soft/blurred shadows, no gradients.
```

---

## 3. Persona Selection Page

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background #E5E5E5, ink #000000, surface #FFFFFF, Inter font-black uppercase, 0px radius, thick borders, hard offset shadows, stamped rotated tags).

Build a POST-LOGIN "CHOOSE YOUR LENS" persona-selection page for LEXGRAPH — the user picks how they want to browse the single indexed document (Gazette of India).

Layout:
- Fixed logo + rotated left search rail, same as other pages.
- Large uppercase black headline top-left, border-left-[12px] border-primary accent bar like the landing hero: "WHO'S ASKING TODAY?"
- Subheadline in muted grey: "Answers, citations and depth adapt to your role."
- Below: a 2x2 grid (or 4-across on desktop) of big square persona CARDS, not just pills — each card is a bold white box, 4px black border, hard shadow, slight alternating rotation (-1deg/1deg checkerboard):
  1. LAWYER — icon: gavel/scale. Copy: "Full statute text, cross-references, precedent trail."
  2. STUDENT — icon: book. Copy: "Simplified breakdowns, definitions, study mode."
  3. CITIZEN — icon: person. Copy: "Plain-language answers, no jargon."
  4. MSME OWNER — icon: briefcase/factory. Copy: "Compliance-focused, action-oriented guidance."
- Each card has a bottom-right corner stamp-style arrow button, black fill, turns red on hover, to confirm selection.
- Bottom of page: a thin black bar stating "CURRENTLY INDEXED: THE GAZETTE OF INDIA — 249 PAGES" in uppercase mono with a small "VERIFIED" red stamp icon next to it.
- Standard black mono footer status bar at the very bottom.

Square corners only, thick black borders, hard non-blurred shadows, no gradients.
```

---

## 4. Dashboard (At-a-Glance)

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background #E5E5E5, ink #000000, surface #FFFFFF, Inter font-black uppercase headings, 0px radius, thick 2-4px black borders, hard offset drop shadows, stamped rotated tags, mono uppercase data labels).

Build a DASHBOARD page — the first screen after persona selection, giving an at-a-glance summary of what the tool does and current system state, for a [PERSONA — show as currently "LAWYER MODE"] user.

Layout:
- Fixed logo top-left, rotated "SEARCH" rail on the left edge, small "[PERSONA] MODE" badge top-right (black box, uppercase, next to a settings gear icon) — same treatment as the "Citizen Mode" badge pattern.
- Hero strip: big black uppercase headline with red left border accent, ~56px: "AT A GLANCE." followed by one line of muted grey body text explaining LexGraph parses the Gazette of India into a verified knowledge graph you can query.
- A 3-4 column stat-card row below, each card white surface / 4px black border / small hard shadow, no rotation (data cards stay level, unlike hero cards):
  - "DOCUMENT INDEXED" → "The Gazette of India" / "249 PAGES"
  - "GRAPH NODES" → big number, e.g. "3,482"
  - "VERIFIED CITATIONS" → big number with small red checkmark stamp
  - "LAST SYNCED" → timestamp, mono style
- Below stats: a 2-column section —
  LEFT (wide): "RECENT QUERIES" — a stacked list of 3-4 rows, each a thin-bordered row with query text, persona tag, and a small red arrow to reopen the chat.
  RIGHT (narrow): "QUICK ACTIONS" — three big stacked black buttons with icons: "ASK A QUESTION" (chat icon), "VIEW KNOWLEDGE GRAPH" (graph/node icon), "UPLOAD DOCUMENT" (upload icon) — each hover-inverts to red.
- A bold horizontal divider (thick black rule) above the footer.
- Standard black mono footer status bar (SYSTEM_STATUS / DOCUMENTS_INDEXED / LAST_UPDATE / VERIFICATION_NODE).

Keep everything square-cornered, high contrast, no gradients or soft shadows — this page should read like a control-room readout crossed with a newspaper front page.
```

---

## 5. Document Upload / Ingestion Page

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background #E5E5E5, ink #000000, surface #FFFFFF, Inter font-black uppercase, 0px radius, thick black borders, hard offset shadows, stamped tags, mono uppercase labels).

Build a DOCUMENT UPLOAD page for LEXGRAPH. The system currently supports exactly ONE indexed document (The Gazette of India, 249 pages), so this page should show that document as already "on file" while also allowing a new upload attempt.

Layout:
- Fixed logo + rotated left search rail as usual.
- Headline with red left-border accent: "FEED THE ARCHIVE."
- Two-panel layout:
  LEFT panel: a large dashed-border (thick, black, still square corners) drop-zone box, centered upload icon, bold uppercase text "DROP PDF HERE OR CLICK TO BROWSE", muted small text "SUPPORTS: PDF · MAX 300 PAGES". Below it a black "UPLOAD DOCUMENT" button, hover red.
  RIGHT panel: a document "index card" styled exactly like the scanned-document card on the landing page — white surface, 4px black border, rotate-2deg, hard red offset shadow shadow-[-16px_16px_0px_0px_#FF0000] — showing:
    - Title: "THE GAZETTE OF INDIA"
    - "249 PAGES · OCR ALIGNED" stamp (same rotated corner stamp style as landing, black box)
    - "VERIFIED" red stamp, rotated, checkmark icon
    - A small progress readout underneath: "PARSED: 100% · GRAPH NODES: 3,482 · LAST INDEXED: [date]"
- Below both panels, a full-width thin black status strip: "ONE DOCUMENT PER WORKSPACE — UPLOADING A NEW FILE WILL REPLACE THE CURRENT INDEX" in uppercase mono red text as a warning.
- Standard black mono footer status bar at the bottom.

Square corners, thick borders, hard shadows only — no gradients, no blur, no rounded corners.
```

---

## 6. Knowledge Graph Pipeline Simulation Page (the showpiece)

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background-dark #000000, background-light #E5E5E5, surface #FFFFFF, Inter font-black uppercase, 0px radius, thick borders, hard offset shadows).

Build a full-screen KNOWLEDGE GRAPH PIPELINE SIMULATION page — a dramatic, animated-feeling visualization of a 249-page PDF (The Gazette of India) being turned into a Neo4j knowledge graph. This is the visual centerpiece of a hackathon demo — make it as striking as possible while staying within the brutalist system (no gradients/glow/soft-blur — use hard color blocks, thick lines, and motion-implying repetition instead).

Layout:
- Background switches to background-dark #000000 for this page only (full black canvas), text and lines in white/red for maximum contrast — like a terminal/control room.
- Fixed logo top-left in white, rotated left search rail unchanged (still black/red).
- Top uppercase mono status line: "PIPELINE_STATUS: PROCESSING..." with a blinking red square indicator.
- A horizontal 5-STAGE PROGRESS RAIL across the top, each stage a square node connected by a thick white line: 
  1. "PDF INGEST" 2. "OCR + CHUNKING" 3. "ENTITY EXTRACTION" 4. "EMBEDDING" 5. "NEO4J GRAPH WRITE"
  Completed stages are filled red with a white checkmark; the active stage pulses/has a red glow-free double-border; future stages are outlined white only.
- Center canvas: a large abstract node-and-edge graph visualization — white circles/squares (nodes) of varying size connected by thin white lines on the black background, with a handful of red nodes representing newly-written entities appearing progressively (implying build-in-progress). Label a few nodes in small uppercase mono text: "SECTION 188", "CHAPTER X", "PUBLIC SERVANT", "PENALTY CLAUSE".
- Right-side fixed panel (like the landing page's Evidence Trail gutter): a live scrolling log console, black bg, white/green-free monospace text, lines like:
  "> NODE CREATED: Section_188"
  "> RELATIONSHIP: DEFINES -> Penalty"
  "> VERIFIED AGAINST SOURCE PAGE 142"
  each new line pushes older ones up, styled like a terminal.
- Bottom strip: three live counters in bold white/red numerals: "PAGES PARSED: 249/249", "NODES CREATED: 3,482", "RELATIONSHIPS: 8,109".
- Footer: same black mono status bar but on dark background, text in white/red instead of black.

Absolutely no soft shadows, glow blur, or rounded corners — achieve "high-tech" purely through contrast, thick lines, blinking/pulsing squares, and monospace data readouts.
```

---

## 7. Knowledge Graph Explorer Page

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background #E5E5E5, ink #000000, surface #FFFFFF, Inter font-black uppercase, 0px radius, thick borders, hard offset shadows).

Build the FINISHED, INTERACTIVE KNOWLEDGE GRAPH EXPLORER page — the calm, browsable counterpart to the pipeline simulation page. Background returns to light #E5E5E5 (not black) here, since this is a working tool, not a loading state.

Layout:
- Fixed logo + rotated left search rail as usual.
- Top bar: headline "EXPLORE THE GRAPH." with red left-border accent, plus a persona badge top-right and a small search-within-graph input (thick black border, square, uppercase placeholder "FILTER NODES...").
- Main canvas: large white surface panel, 4px black border, filling most of the screen — containing a node-link graph diagram (nodes as square/circle white boxes with 2px black borders, labeled in bold uppercase mono, e.g. "CHAPTER X", "§188", "PUBLIC SERVANT", "PENALTY", "SMALL CLAIMS COURT") connected by clean thick black lines with small arrowheads for directional relationships. Selected/hovered node gets a red 4px border and red connecting lines.
- Left of canvas (or floating chip row above it): a legend key — square swatches explaining node types: "STATUTE" (black), "DEFINITION" (grey), "VERIFIED SOURCE" (red) — matching the stamp language from other pages.
- Right sidebar (fixed width, like the Evidence Trail gutter from the landing page): "NODE DETAIL" panel — when a node is selected, shows its full text, a "VERIFIED" red stamp, source page number, and a black "ASK ABOUT THIS →" button that would route to the chatbot page.
- Bottom-left floating control cluster: zoom in/out square buttons (black, hover red) and a "RESET VIEW" button, all square corners thick borders.
- Standard black mono footer status bar.

Square corners, thick borders, hard shadows, no gradients or blur.
```

---

## 8. Chatbot / Ask-a-Question Page (with Evidence Trail)

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background #E5E5E5, ink #000000, surface #FFFFFF, Inter font-black uppercase headings, 0px radius, thick 2-4px black borders, hard offset shadows shadow-[16px_16px_0px_0px_#000000], citation chips in red).

Build the CHATBOT / ASK-A-QUESTION page — the core output screen where a user (in one of LAWYER/STUDENT/CITIZEN/MSME modes) asks a question about The Gazette of India and gets an answer tailored to their persona, with a live evidence trail alongside it.

Layout:
- Fixed logo top-left, rotated left search rail (this doubles as the main query input — reuse exactly, black bg turning red on focus, "ENTER LEGAL QUERY OR CASE CITATION...").
- Top-right: current persona badge (e.g. "LAWYER MODE") in a black box next to a settings icon, matching dashboard.
- Two-column main area below a thin divider:
  LEFT column (answer, ~55% width): 
    - Small black "YOUR QUESTION" label pill, then the question restated as a bold uppercase black headline.
    - Answer body in clean Inter medium text, structured with a highlighted callout box (white surface, thick black left border ~8px, light shadow) for "IN SIMPLE TERMS" bullet takeaways — bullets use bold red checkmarks.
    - Inline citation chips like "§ 188" — small red-filled uppercase bold pills, clickable, matching the landing page citation-tag style exactly.
    - A "DEEP DIVE" section below with more narrative detail in the same body style.
  RIGHT column (evidence trail, ~45% width, sticky/fixed while left scrolls): 
    - Header "EVIDENCE TRAIL" in bold uppercase with a small graph-node icon, plus zoom controls top-right.
    - A vertical stack of connected evidence cards (white surface, 2px black border, small hard shadow, NOT rotated — data cards stay level): "USER QUERY" card → connects via a thick line down to "STATUTE — § 188 [VERIFIED red stamp]" card → branches to "DEFINITION" card and "LEGAL REMEDY" card, mimicking a small live graph excerpt relevant to just this answer.
    - Below the cards: "PRIMARY SOURCES" list — each source a thin-bordered row with a 4px left accent stripe (black), title in bold, one-line description in muted grey.
- Bottom of page: standard black mono footer status bar.

Square corners, thick black borders, hard non-blurred shadows only, uppercase headings, no gradients.
```

---

## 9. How Verification Works (Explainer Page)

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background #E5E5E5, ink #000000, surface #FFFFFF, Inter font-black uppercase, 0px radius, thick borders, hard offset shadows).

Build a "HOW VERIFICATION WORKS" static explainer page (linked from the top-right nav on every other page).

Layout:
- Fixed logo + rotated left search rail as usual.
- Big uppercase black headline with red left-border accent: "TRUST, BUT VERIFY."
- Subheadline in muted grey explaining every answer traces back to an exact page/section of the source document, OCR-aligned and checked.
- A horizontal 4-step process strip (numbered 01-04, big bold numerals in outline style), each step a square white card with thick black border, no rotation, icon + short title + 1-2 line description:
  01. OCR ALIGNMENT — page scanned and cross-checked character by character
  02. ENTITY EXTRACTION — statutes, sections, definitions identified
  03. GRAPH VERIFICATION — relationships checked against the Neo4j graph
  04. CITATION STAMP — every answer gets a VERIFIED or OCR ALIGNED tag
- Below: a large example visual reusing the landing page's "scanned document + stamps" treatment (rotated white document card, thick border, hard red offset shadow, VERIFIED/OCR ALIGNED corner stamps) to make the explanation concrete.
- Standard black mono footer status bar.

Square corners, thick borders, hard shadows, no gradients or soft blur.
```

---

## 10. Query History / Saved Answers (stretch page)

```
Design system: LEXGRAPH brutalist editorial (red #FF0000, background #E5E5E5, ink #000000, surface #FFFFFF, Inter font-black uppercase, 0px radius, thick borders, hard offset shadows).

Build a QUERY HISTORY page listing past questions asked across sessions.

Layout:
- Fixed logo + rotated left search rail as usual.
- Headline with red left-border accent: "THE RECORD."
- A single-column stacked list of history rows, each a white surface row with 2px black border (thicker 4px on hover), containing: persona tag chip (small, colored per mode), the question text in bold, a one-line answer preview in muted grey, a timestamp in mono uppercase on the right, and a small red arrow icon to reopen in the chatbot page.
- A filter bar above the list: square toggle buttons "ALL / LAWYER / STUDENT / CITIZEN / MSME" plus a date-range mono input, same button styling as persona pills elsewhere.
- Empty state (for when no history exists yet): centered bold uppercase text "NO QUERIES YET." with a black "ASK YOUR FIRST QUESTION →" button.
- Standard black mono footer status bar.

Square corners, thick borders, hard shadows, no gradients.
```

---

## Notes for when you send back the Stitch HTML

- Send them in the order above (Login → Signup → Persona → Dashboard → Upload → Pipeline → Explorer → Chatbot → Verification → History) and I'll wire them into one consistent React/Tailwind frontend, matching the token set at the top of this doc exactly so nothing drifts between pages.
- If Stitch renders MSME with no distinct color, I'll leave the whole system monochrome+red as-is (matches the reference more faithfully than inventing persona colors, unlike your other LexGraph template).
- Flag if you want the pipeline simulation page to be a real animated build (JS-driven, actually stepping through stages) vs. a static "mid-process" screenshot — that changes how I structure the component.
