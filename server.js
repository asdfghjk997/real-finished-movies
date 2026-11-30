const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// Only add game hosts you own or are authorized to proxy.
const games = {
  demo: "https://games.example.com",
};

for (const [id, target] of Object.entries(games)) {
  app.use(
    `/proxy/${id}`,
    createProxyMiddleware({
      target,
      changeOrigin: true,
      secure: true,
      ws: true,
    })
  );
}

// TMDB proxy: the token stays on the server and is never sent to the browser.
const TMDB_TOKEN = process.env.TMDB_TOKEN;

app.get(/^\/api\/tmdb\/(.+)$/, async (req, res) => {
  if (!TMDB_TOKEN) {
    return res.status(500).json({ status_message: "Set TMDB_TOKEN on the server." });
  }
  const path = req.params[0];
  // Only allow plain TMDB API paths, such as discover/movie or search/multi.
  if (!/^[a-z0-9/_-]+$/i.test(path)) {
    return res.status(400).json({ status_message: "Bad path." });
  }
  const url = new URL("https://api.themoviedb.org/3/" + path);
  for (const [k, v] of Object.entries(req.query)) url.searchParams.set(k, String(v));
  try {
    const r = await fetch(url, {
      headers: { Authorization: "Bearer " + TMDB_TOKEN, accept: "application/json" },
    });
    res.status(r.status).type("json").send(await r.text());
  } catch {
    res.status(502).json({ status_message: "TMDB unreachable." });
  }
});

app.use(express.static("public"));

app.listen(3000, () => {
  console.log("Game hub running at http://localhost:3000");
});
