import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const testsDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(testsDirectory, "..");
const htmlFiles = ["index.html", "behind-the-build.html"];
const documents = new Map(
  htmlFiles.map((file) => [file, readFileSync(resolve(projectRoot, file), "utf8")])
);

function attributeValues(html, attribute) {
  const values = [];
  const expression = new RegExp(`\\b${attribute}\\s*=\\s*["']([^"']+)["']`, "gi");
  for (const match of html.matchAll(expression)) values.push(match[1]);
  return values;
}

function idsFor(html) {
  return attributeValues(html, "id");
}

function localDestination(sourceFile, href) {
  const [pathname, fragment = ""] = href.split("#");
  const targetFile = pathname || sourceFile;
  return {
    path: resolve(projectRoot, targetFile),
    fragment: decodeURIComponent(fragment)
  };
}

test("the teaching route exposes all eight stable module anchors", () => {
  const html = documents.get("behind-the-build.html");
  const ids = idsFor(html);
  for (let module = 1; module <= 8; module += 1) {
    const anchor = `module-${String(module).padStart(2, "0")}`;
    assert.equal(ids.filter((id) => id === anchor).length, 1, `${anchor} should appear exactly once`);
  }
  assert.match(documents.get("index.html"), /href=["']behind-the-build\.html["']/);
});

test("HTML IDs are unique within each document", () => {
  for (const [file, html] of documents) {
    const ids = idsFor(html);
    assert.equal(new Set(ids).size, ids.length, `${file} contains a duplicate ID`);
  }
});

test("every local link resolves to a file and any named fragment exists", () => {
  for (const [sourceFile, html] of documents) {
    for (const href of attributeValues(html, "href")) {
      if (/^(?:https:|mailto:|tel:)/.test(href)) continue;
      const destination = localDestination(sourceFile, href);
      assert.ok(
        destination.path === projectRoot || destination.path.startsWith(`${projectRoot}${sep}`),
        `${sourceFile} links outside the project: ${href}`
      );
      assert.ok(existsSync(destination.path), `${sourceFile} has a missing local target: ${href}`);
      if (destination.fragment) {
        assert.equal(extname(destination.path), ".html", `${href} uses a fragment on a non-HTML file`);
        const targetHtml = readFileSync(destination.path, "utf8");
        assert.ok(
          idsFor(targetHtml).includes(destination.fragment),
          `${sourceFile} links to missing fragment ${href}`
        );
      }
    }
  }
});

test("external links use HTTPS and retain the named evidence routes", () => {
  const links = [...documents.values()].flatMap((html) => attributeValues(html, "href"));
  const externalLinks = links.filter((href) => /^https?:/.test(href));
  assert.ok(externalLinks.length >= 6, "expected source, repository, and public-site links");
  assert.ok(externalLinks.every((href) => href.startsWith("https://")), "an external link is not HTTPS");
  assert.ok(externalLinks.includes("https://github.com/buildLittleWorlds/game-of-life-field-guide"));
  assert.ok(externalLinks.includes("https://buildlittleworlds.github.io/game-of-life-field-guide/"));
});

test("each document has one H1 and no skipped heading levels", () => {
  for (const [file, html] of documents) {
    const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
    assert.equal(levels.filter((level) => level === 1).length, 1, `${file} should have one H1`);
    for (let index = 1; index < levels.length; index += 1) {
      assert.ok(levels[index] <= levels[index - 1] + 1, `${file} skips a heading level`);
    }
  }
});

test("the static site has no remote runtime, embedded frame, tracking hook, or autoplay", () => {
  const markup = [...documents.values()].join("\n");
  const scripts = readFileSync(resolve(projectRoot, "app.js"), "utf8");
  assert.doesNotMatch(markup, /<script\b[^>]*\bsrc=["']https?:/i);
  assert.doesNotMatch(markup, /<link\b[^>]*\bhref=["']https?:/i);
  assert.doesNotMatch(markup, /<(?:iframe|object|embed)\b/i);
  assert.doesNotMatch(markup, /\bautoplay(?:\s|=|>)/i);
  assert.doesNotMatch(`${markup}\n${scripts}`, /\b(?:gtag|googletag|mixpanel|segment|plausible)\s*\(/i);
  assert.doesNotMatch(scripts, /document\.cookie|localStorage|sessionStorage/);
});

test("each evidence record is dated and labeled as a later teaching reconstruction", () => {
  for (let module = 1; module <= 8; module += 1) {
    const number = String(module).padStart(2, "0");
    const path = resolve(projectRoot, `evidence/2026-08-21-module-${number}.md`);
    assert.ok(existsSync(path), `missing evidence record for module ${number}`);
    const record = readFileSync(path, "utf8");
    assert.match(record, /Date created: 2026-08-21/);
    assert.match(record, /Teaching reconstruction created after the original site build/);
    assert.match(documents.get("behind-the-build.html"), new RegExp(`evidence/2026-08-21-module-${number}\\.md`));
  }
});
