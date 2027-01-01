import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { embed } from "../tools/build-widget.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
test("the standalone widget is up to date and self-contained", () => {
  const html = read("embed.html");
  assert.equal(html, embed());
  assert.doesNotMatch(html, /<script[^>]+src|<link |<img |fetch\s*\(|localStorage/);
});

test("sample questions have text and every quotation retains its author", () => {
  const deck = JSON.parse(
    read("assets/samples.js").split("window.textNibSamples = ")[1].trim().replace(/;$/, ""),
  );
  for (const lang of ["en", "ko"]) {
    for (const kind of ["journal", "quote"]) {
      const lines = deck[lang][kind];
      assert.equal(new Set(lines.map((row) => row.text)).size, 3);
      for (const line of lines) {
        assert.ok(line.text.trim());
        if (kind === "quote") assert.ok(line.author.trim());
      }
    }
  }
});

test("both quick starts connect a public example to the correct free account page", () => {
  const { args } = JSON.parse(read("tutorials/mcp.json")).mcpServers.textnib;
  for (const lang of ["en", "ko"]) {
    const intro = read(lang === "en" ? "README.md" : "README.ko.md").split("\n## ")[1];
    const endpoint = intro.match(/curl -fsS '([^']+)'/)?.[1];
    assert.equal(endpoint, "https://api.textnib.com/examples/scripture?language=en&book_id=JHN&chapter=3&verse=16");
    assert.ok(intro.includes(`(${endpoint})`));
    assert.ok(intro.includes(`npx --yes ${args[1]} sample scripture --lang id`));
    const signup = new URL(intro.match(/\]\((https:[^)]+\/signup\?[^)]+)\)/)?.[1]);
    assert.equal(signup.origin, "https://textnib.com");
    assert.equal(signup.pathname, lang === "en" ? "/signup" : "/ko/signup");
    assert.deepEqual(Object.fromEntries(signup.searchParams), {
      utm_source: "github",
      utm_medium: "referral",
      utm_campaign: `tn_developers_${lang}`,
    });
    assert.ok(intro.includes("POST https://api.textnib.com/v1/content"));
  }
});

test("browser paths and tutorial links resolve inside the example", () => {
  for (const name of [
    "README.md",
    "README.ko.md",
    "tutorials/node.md",
    "tutorials/python.md",
    "tutorials/mcp.md",
    "tutorials/midnight.md",
    "tutorials/readings.md",
  ]) {
    const doc = read(name);
    for (const [, link] of doc.matchAll(/\]\(([^)]+)\)/g)) {
      if (link.startsWith("https://")) continue;
      const file = new URL(link, new URL(`../${name}`, import.meta.url));
      assert.ok(file.href.startsWith(new URL("../", import.meta.url).href));
      assert.ok(readFileSync(file).length > 0);
    }
  }
  assert.doesNotMatch(read("assets/app.js"), /TEXTNIB_API_KEY|fetch\s*\(|XMLHttpRequest|sendBeacon/);
  const config = JSON.parse(read("tutorials/mcp.json")).mcpServers.textnib;
  assert.equal(config.command, "npx");
  assert.deepEqual(config.args.slice(0, 2), ["--yes", "@textnib/sdk@0.9.0"]);
  assert.deepEqual(config.args.slice(-3), ["mcp", "--lang", "en"]);
  assert.equal(config.env, undefined);
  assert.ok(read("tutorials/mcp.md").includes(read("tutorials/mcp.json").trim()));
});
