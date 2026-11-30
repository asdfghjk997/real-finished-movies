// Builds public/catalog.json from TMDB's public daily ID exports (no API key needed).
// Usage: node scripts/build-catalog.js [maxPerType]   e.g. node scripts/build-catalog.js 20000
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const MAX = Number(process.argv[2]) || 20000;

function stampFor(daysAgo) {
  const d = new Date(Date.now() - daysAgo * 86400000);
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  return `${mm}_${dd}_${d.getUTCFullYear()}`;
}

async function download(name) {
  // Exports are published daily; try yesterday, then the day before.
  for (const daysAgo of [1, 2, 3]) {
    const url = `http://files.tmdb.org/p/exports/${name}_${stampFor(daysAgo)}.json.gz`;
    const r = await fetch(url);
    if (!r.ok) continue;
    const text = zlib.gunzipSync(Buffer.from(await r.arrayBuffer())).toString("utf8");
    return text.split("\n").filter(Boolean).map(line => JSON.parse(line));
  }
  throw new Error(`Could not download ${name} export`);
}

function top(rows, type) {
  return rows
    .filter(x => !x.adult)
    .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
    .slice(0, MAX)
    .map(x => ({
      t: type,
      id: x.id,
      title: x.title || x.name || x.original_title || x.original_name || "Untitled",
      pop: Math.round((x.popularity || 0) * 10) / 10
    }));
}

async function main() {
  const movies = top(await download("movie_ids"), "movie");
  const shows = top(await download("tv_series_ids"), "tv");
  const out = path.join(__dirname, "..", "public", "catalog.json");
  fs.writeFileSync(out, JSON.stringify([...movies, ...shows]));
  console.log(`Wrote ${movies.length} movies and ${shows.length} TV shows to public/catalog.json`);
}

main().catch(e => { console.error(e.message); process.exit(1); });
```__
