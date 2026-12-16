# Lajvora Live Score Worker (free, unlimited users)

All app users read this Worker. It caches the score API answer for 30 seconds,
so the API is called about 2 times per minute no matter how many users.

## Deploy (one time)
1. Sign up free: cricketliveapi.com/register (cricket key) and football-data.org (football key).
2. Cloudflare dashboard > Workers & Pages > Create Worker, name: lajvora-score
3. Paste score-worker.js code, Deploy.
4. Worker Settings > Variables and Secrets: add secret CRICKET_API_KEY and FOOTBALL_API_KEY.
5. Copy Worker URL, for example https://lajvora-score.YOURNAME.workers.dev
6. In Lajvora Admin > Settings > Live Cricket: paste Worker URL + /cricket
   Example: https://lajvora-score.YOURNAME.workers.dev/cricket
   Football Worker URL: https://lajvora-score.YOURNAME.workers.dev/football
7. Turn ON, Publish Live Scores. Keys stay only in Worker secrets, never in app/chat.
