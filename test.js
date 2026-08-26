// Smoke check: run `node test.js`. Fails if the site's wiring breaks.
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const pages = fs.readdirSync(__dirname).filter((f) => f.endsWith(".html"));
assert.ok(pages.length >= 11, `expected 11 pages, found ${pages.length}`);

const lex = fs.readFileSync(path.join(__dirname, "assets", "lex.js"), "utf8");

// 1. Every page pulls in the shared chrome + tokens, so none can drift.
for (const p of pages) {
  const html = fs.readFileSync(path.join(__dirname, p), "utf8");
  assert.ok(html.includes("assets/lex.js"), `${p} is missing assets/lex.js`);
  assert.ok(html.includes("assets/lex.css"), `${p} is missing assets/lex.css`);
  assert.ok(!/tailwind\.config\s*=/.test(html), `${p} redefines tailwind.config — tokens must stay in lex.js`);
}

// 2. Every internal link points at a file that exists.
for (const p of pages) {
  const html = fs.readFileSync(path.join(__dirname, p), "utf8");
  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (/^(https?:|#|mailto:)/.test(href)) continue;
    const target = href.split(/[?#]/)[0];
    assert.ok(fs.existsSync(path.join(__dirname, target)), `${p} links to missing ${target}`);
  }
  // chat.html?q=... links built in JS must also resolve
  for (const m of html.matchAll(/location\.href = "([a-z]+\.html)/g)) {
    assert.ok(fs.existsSync(path.join(__dirname, m[1])), `${p} redirects to missing ${m[1]}`);
  }
}

// 3. Every page in the nav index exists.
const listed = [...lex.matchAll(/\["([a-z]+\.html)", "/g)].map((m) => m[1]);
assert.strictEqual(listed.length, 11, `nav index lists ${listed.length} pages, expected 11`);
for (const f of listed) {
  assert.ok(fs.existsSync(path.join(__dirname, f)), `nav index points at missing ${f}`);
}

// 4. Locked design tokens, in one place only.
for (const token of ["#FF0000", "#E5E5E5", "#000000", "#FFFFFF", "#888888"]) {
  assert.ok(lex.includes(token), `token ${token} missing from lex.js`);
}

console.log(`OK — ${pages.length} pages, ${listed.length} indexed, links resolve, tokens locked.`);
