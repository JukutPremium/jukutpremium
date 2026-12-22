// Sanity checks on the generated output: SVG is well-formed enough, self-contained, within budget, and the README uses every tile.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../dist/cards/", import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith(".svg"));
const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8");

test("cards exist", () => assert.ok(files.length >= 8, `only ${files.length} cards`));

for (const f of files) {
  test(`${f} is self-contained and within budget`, () => {
    const svg = readFileSync(new URL(f, dir), "utf8");
    assert.match(svg, /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    assert.ok(svg.trimEnd().endsWith("</svg>"));
    assert.ok(!/<script|<foreignObject|<image\b|onload=|javascript:/i.test(svg), "forbidden element");
    const external = [...svg.matchAll(/(?:href|src)="(https?:[^"]+)"/g)];
    assert.equal(external.length, 0, "external reference");
    assert.ok(Buffer.byteLength(svg) < 150 * 1024, "over 150 KB");
    assert.ok(/prefers-reduced-motion/.test(svg), "missing reduced-motion rule");
  });
  test(`${f} is used by the README`, () => assert.ok(readme.includes(`profile/dist/cards/${f}`)));
}
