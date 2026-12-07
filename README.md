# Patrick Williams: resume

An FF7-menu-styled resume built with Next.js 16.5 (Cache Components + Partial Prefetching), [materia-ui](https://github.com/bruceblay/materia-ui), and [ui-sdk](https://ui-sdk.dev).

| Menu    | Route      | Content                                                 |
| ------- | ---------- | ------------------------------------------------------- |
| Status  | `/`        | Summary, stats, current role                            |
| Equip   | `/equip`   | Work history, clients and partners, education           |
| Materia | `/materia` | Skills by type, with mastery stars                      |
| Item    | `/items`   | Side projects, with live GitHub stars                   |
| Journal | `/journal` | Latest posts from reticulated.net (RSS)                 |
| Config  | `/config`  | Window color, music, and sound effects with volumes (saved in localStorage) |
| Save    | `/save`    | Contact                                                 |

Audio is off by default. Music and sound effects each have a switch in the side panel and a volume slider on Config. Sound effects come from materia-ui's `SoundProvider`. Music is the looping file `public/music/theme.wav`, which isn't downloaded until someone turns music on. The placeholder is an original chiptune loop rendered by `python3 scripts/render_theme.py`. To change the music, replace that file with a track you have the rights to, or point `MUSIC_SRC` in `lib/music-player.ts` at another file (MP3 or OGG files are much smaller than WAV).

Content lives in `lib/resume.ts` and `lib/projects.ts`.

## Caching strategy

Every page is prerendered into a static shell and served from Vercel's CDN. Nothing reads cookies or headers, so no route renders per request.

| Layer               | What                                  | How                                                             | Lifetime                             |
| ------------------- | ------------------------------------- | --------------------------------------------------------------- | ------------------------------------ |
| Static              | Resume, skills, project copy          | Plain imports, prerendered at build                              | Until next deploy                    |
| Cached: `github`    | Repo stars, languages, push dates     | `getRepoStats()`: `'use cache'` + `cacheLife('github')` + `cacheTag('github')` | stale 5m · revalidate 1h · expire 7d |
| Cached: `journal`   | reticulated.net RSS                   | `getJournal()`: `'use cache'` + `cacheLife('journal')` + `cacheTag('journal')` | stale 1h · revalidate 6h · expire 30d |
| Failure fallback    | Either upstream down or rate-limited  | `cacheLife('minutes')` in the catch branch                        | Retries within minutes, never pins an empty result |
| Client-only         | Play clock, theme, sound              | `useSyncExternalStore`, server snapshot is a placeholder         | n/a                                  |

Profiles are defined in `next.config.ts`. Only trimmed fields are cached, so entries stay small. Because the layout shows the total star count, every page revalidates hourly in the background (stale-while-revalidate): visitors never wait on GitHub.

### On-demand revalidation

`POST /api/revalidate` marks tags stale with `revalidateTag(tag, 'max')`:

```bash
# Both tags, or pick one with ?tag=github / ?tag=journal
curl -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" https://resume.reticulated.net/api/revalidate?tag=journal
```

It also accepts GitHub webhooks: add one on your GitHub account or repos pointing at `/api/revalidate`, content type `application/json`, with `REVALIDATE_SECRET` as the secret. Signed deliveries revalidate the `github` tag.

## Develop

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm test
```

## Deploy to Vercel on a reticulated.net subdomain

1. `vercel link` (or import the repo in the dashboard). The framework is detected as Next.js.
2. Set env vars for Production: `NEXT_PUBLIC_SITE_URL`, `REVALIDATE_SECRET`, and optionally `GITHUB_TOKEN`.
3. `vercel --prod`.
4. Add the domain: `vercel domains add resume.reticulated.net` (or Project → Settings → Domains).
5. At your DNS provider for reticulated.net, add `CNAME resume → cname.vercel-dns.com`. Vercel issues the certificate once it resolves.

Unofficial fan-styled UI; Final Fantasy VII is a trademark of Square Enix.
