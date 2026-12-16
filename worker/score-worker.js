// Lajvora live score cache Worker (Cloudflare free).
// Routes: /cricket -> CricketLiveApi live, /football -> football-data.org LIVE.
// Secrets (Worker Settings > Variables): CRICKET_API_KEY, FOOTBALL_API_KEY
// Cache 30s at edge so unlimited app users share ~2 API calls/minute.
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cache = caches.default;
    const cacheKey = new Request(url.origin + url.pathname);
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
    let upstream, headers = {};
    if (url.pathname === '/football') {
      upstream = 'https://api.football-data.org/v4/matches?status=LIVE';
      headers = { 'X-Auth-Token': env.FOOTBALL_API_KEY || '' };
    } else {
      upstream = 'https://cricketliveapi.com/api/v1/cricket/live';
      headers = { 'Authorization': 'Bearer ' + (env.CRICKET_API_KEY || '') };
    }
    const r = await fetch(upstream, { headers });
    const body = await r.text();
    const resp = new Response(body, {
      status: r.status,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=30', 'Access-Control-Allow-Origin': '*' }
    });
    if (r.ok) ctx.waitUntil(cache.put(cacheKey, resp.clone()));
    return resp;
  }
};
