const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const site = "https://harsimran30.github.io/ab-900-practice-lab/";
const noQuery = url => url.split("?")[0];
const pngSize = file => { const b = fs.readFileSync(file); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`; };

test("every page has working icons, a manifest, and an absolute preview image", () => {
  const titles = new Set(), descriptions = new Set();
  for (const page of ["index.html", "exam-style/index.html", "flashcards/index.html", "compare/index.html", "official-practice.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8"), dir = path.dirname(path.join(root, page));
    const links = [...html.matchAll(/<link rel="(icon|apple-touch-icon|manifest)" href="([^"]+)"/g)];
    assert.deepEqual(links.map(m => m[1]).sort(), ["apple-touch-icon", "icon", "icon", "icon", "manifest"], page);
    for (const [, , href] of links) {
      assert.ok(!/^(?:\/|https?:)/.test(href), `${page}: ${href} must be relative`);
      assert.ok(fs.existsSync(path.join(dir, noQuery(href))), `${page}: ${href}`);
    }
    const image = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert.ok(image.startsWith(site) && fs.existsSync(path.join(root, noQuery(image.slice(site.length)))), page);
    titles.add(html.match(/<title>([^<]+)/)[1]);
    descriptions.add(html.match(/name="description" content="([^"]+)"/)[1]);
  }
  assert.equal(titles.size, 5);
  assert.equal(descriptions.size, 5);
});

test("manifest and preview images have the sizes that they declare", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "site.webmanifest"), "utf8"));
  assert.equal(manifest.display, "browser");
  for (const icon of manifest.icons.filter(i => i.type === "image/png")) assert.equal(pngSize(path.join(root, noQuery(icon.src))), icon.sizes);
  assert.ok(manifest.icons.some(i => i.purpose === "maskable"));
  assert.equal(pngSize(path.join(root, "brand/apple-touch-icon.png")), "180x180");
  assert.equal(pngSize(path.join(root, "brand/preview.png")), "1200x630");
});
