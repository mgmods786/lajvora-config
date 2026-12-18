# Lajvora — Afghan Live TV

**Latest version: v1.0.0** (versionCode 21)

Download Lajvora:
https://drive.google.com/file/d/1ZbUARKhNTG6wjJ_dQhIlf1Yb3TtyCuft/view?usp=drivesdk

Website: https://mgmods786.github.io/lajvora-website/

946 live channels in one app — Afghanistan TV, Cricket, Sports, Football, Boxing, News, Movies, Music, Kids, Documentary, Entertainment, Education, Religious and World TV, with country flags and names.

- Crystal emerald-green design with gold crown logo
- No login gate, opens Home directly; optional Google sign-in in Settings
- Pashto / Dari / English
- Search, categories, country filter and favorites
- Player Fit / Zoom, tap to show/hide controls, true fullscreen
- In-app force update (this repo's `update.json`)
- Channels update online from `channels.json` without an app update
- Admin app: manage channels, publish online, force update, and see Total Members, Online Now and Watching Live Now
- Ads are OFF; a Monetag banner slot is ready in Admin for later (`ads.json`)

This repo is the public config only: `channels.json`, `update.json`, `ads.json` and `SUPABASE_SETUP.sql`. App code is in private repositories.

## Online changes (no APK update)
Edit online, app reads on open + every 5 min, cache fallback:
- channels.json — channels/categories/countries (youtube/web filtered in app)
- appconfig.json — banner, announcement, texts (tagline/searchHint), categories order, feature flags (scores/cricket/football/search/sportToggle/ads), scores source (espn|sportsdb) + refreshSeconds
- ads.json — Monetag on/off + zone
- score.json — optional worker/API override
- update.json — ONLY for true code-fix APK releases
