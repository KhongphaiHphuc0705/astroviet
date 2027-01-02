// Run with Node 22 from this directory. Arguments are the before and after frontend roots.
// Each needs "npx vite build --manifest --outDir dist-map (before) or --outDir ../dist-map (after)". After also needs "npm run build".
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, basename, extname } from "node:path";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
// For the KG-S6-23 candidate, use a separate output directory to preserve the original results.
const [before, after, output = "."] = process.argv.slice(2);
const sha = (data) => createHash("sha256").update(data).digest("hex");
const read = (file) => readFileSync(file, "utf8");
const save = (file, rows) =>
  writeFileSync(
    join(output, file),
    rows.map((r) => r.join(",")).join("\n") + "\n",
  );
const home = "src/pages/home/page.tsx";
const rows = (file) =>
  read(file)
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((r) => r.replaceAll('"', "").split(","));
const baseline = new Map(
  rows("../sprint6_m4b_before/bundles.csv").map(([file, raw, gzip, , hash]) => [
    file,
    { raw, gzip, hash },
  ]),
);
function inspect(root, old) {
  const mapped = join(root, old ? "dist-map" : "../dist-map");
  const map = JSON.parse(read(join(mapped, ".vite/manifest.json")));
  const dir = join(root, old ? "dist-map" : "dist", "assets");
  const files = readdirSync(dir)
    .filter((s) => /\.(js|css)$/.test(s))
    .sort();
  const result = new Map();
  for (const file of files) {
    const data = readFileSync(join(dir, file));
    const hash = sha(data),
      gz = gzipSync(data).length;
    const meta = Object.values(map).find((v) => basename(v.file) === file);
    assert(
      meta ||
        (file.endsWith(".css") &&
          Object.values(map).some((v) => v.css?.includes("assets/" + file))),
      file,
    );
    const parent =
      file.startsWith("page-") && file.endsWith(".css")
        ? Object.values(map).find((v) => v.css?.includes("assets/" + file))
        : null;
    const key = parent
      ? parent.src + ".css"
      : meta?.src && !meta.src.startsWith("_")
        ? meta.src
        : file.replace(/-[\w-]{8}(\.\w+)$/, "$1");
    assert(!result.has(key), key);
    if (old)
      assert.deepEqual(
        baseline.get(file),
        { raw: String(data.length), gzip: String(gz), hash },
        file,
      );
    else
      assert.equal(sha(readFileSync(join(mapped, "assets", file))), hash, file);
    result.set(key, { file, gz, hash, bytes: data.length });
  }
  if (old) assert.equal(files.length, baseline.size);
  {
    const visited = new Set();
    function visit(k) {
      if (visited.has(k)) return;
      visited.add(k);
      for (const dep of map[k].imports ?? []) visit(dep);
    }
    // A lazy page may no longer import the entry itself. Count the union.
    visit("index.html");
    visit(home);
    const closure = [...visited].map((k) => map[k].file).sort();
    const staticJs = closure.filter((file) => file.endsWith(".js"));
    const bytes = staticJs.reduce(
      (sum, file) => sum + gzipSync(readFileSync(join(mapped, file))).length,
      0,
    );
    console.log(
      old ? "Before" : "After",
      "Landing static JS sum gzip bytes",
      bytes,
    );
    console.log("Static JS files", staticJs.length);
    if (!old && output === "kg23") {
      const layouts = [
        "src/app/routing/ProtectedLayout.tsx",
        "src/widgets/auth-layout/index.tsx",
      ];
      for (const layout of layouts) {
        assert(map["index.html"].dynamicImports.includes(layout), layout);
        assert(!visited.has(layout), layout);
      }
      assert(!closure.some((file) => file.includes("/app-layout-")));
      const limit = b.get("index.html").gz;
      assert(result.get("index.html").gz <= limit + 2000);
      console.log(
        "PASS deferred Auth and protected layouts, entry within B-05 + 2000 bytes",
      );
    }
    assert(!closure.some((k) => /\/chart-|interpretation/i.test(k)));
    assert(!visited.has("src/pages/app/charts/detail/page.tsx"));
    assert(!map[home].dynamicImports?.length);
    console.log(
      "Landing static JS incl. entry (router lazy targets excluded)",
      closure.join(" "),
    );
    console.log(
      "Landing direct dynamic imports 0, chart and Interpretation absent from static closure",
    );
  }
  console.log(
    old
      ? "Baseline files matching raw/gzip/hash"
      : "Current files matching normal build",
    files.length,
  );
  return result;
}
const b = inspect(before, true),
  a = inspect(after, false);
const table = [
  [
    "module",
    "before_file",
    "after_file",
    "before_gzip",
    "after_gzip",
    "delta_bytes",
    "percent",
    "after_raw",
    "after_sha256",
  ],
];
for (const k of [...new Set([...b.keys(), ...a.keys()])].sort()) {
  const x = b.get(k),
    y = a.get(k),
    d = (y?.gz ?? 0) - (x?.gz ?? 0);
  const pct = x ? ((100 * d) / x.gz).toFixed(2) : "";
  table.push([k, x?.file, y?.file, x?.gz, y?.gz, d, pct, y?.bytes, y?.hash]);
  if (
    k === "index.html" ||
    k === home ||
    (x && y && d / x.gz > 0.1) ||
    (!x && y.gz > 10000)
  )
    console.log(k, x?.gz ?? "-", y?.gz ?? "-", d, pct || "new");
}
const css = (m) =>
  [...m.values()].reduce(
    (n, r) => n + (extname(r.file) === ".css" ? r.gz : 0),
    0,
  );
console.log("CSS sum per file", css(b), css(a), css(a) - css(b));
save("bundles.csv", table);
const kb = rows("../sprint6_m4b_before/kb-content.csv");
assert.equal(kb.length, 15);
const content = [["file", "sha256", "status"]];
for (const [file, expected] of kb) {
  const hash = sha(
    readFileSync(join(after, "src/features/knowledge-base/content", file)),
  );
  assert.equal(hash, expected, file);
  content.push([file, hash, "PASS"]);
}
save("kb-content.csv", content);
const dist = join(after, "dist");
const html = [
  "knowledge.html",
  ...readdirSync(join(dist, "knowledge"))
    .filter((f) => f.endsWith(".html"))
    .map((f) => "knowledge/" + f),
];
assert.equal(html.length, 17);
for (const file of html) {
  const page = read(join(dist, file));
  assert(
    !page.includes("og:image") &&
      /rel="canonical"/.test(page) &&
      page.includes("data-prerendered"),
    file,
  );
  assert.equal((page.match(/<h1\b/g) || []).length, 1);
}
const urls = [
  ...read(join(dist, "sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g),
].map((m) => new URL(m[1]).pathname);
assert.equal(urls.length, 17);
assert.deepEqual(
  urls.sort(),
  [
    "/",
    "/knowledge",
    ...kb.map(([k]) => "/knowledge/" + basename(k, ".md")),
  ].sort(),
);
assert(
  read(join(dist, "landing.html")).includes("astroviet-landing-1200x630.png"),
);
assert(
  !/og:image|data-prerendered|rel="canonical"|<h1\b/.test(
    read(join(dist, "index.html")),
  ),
);
console.log(
  "PASS Markdown SHA-256 15/15, 17 KB HTML canonical, single h1 and no og:image, sitemap 17 unique paths, Landing OG and neutral index",
);
