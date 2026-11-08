<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Single-page invitation at `/`; sections live in `src/components/invite/*`. Why: one shareable link for guests.
- All wedding facts, links and pure helpers live in `src/lib/wedding.ts` (tested in `wedding.test.ts`). Why: one source for copy, links and tests.
- All visitor text goes through `src/lib/i18n.tsx` (English + Gujarati dictionaries); Gujarati fonts swap via `[data-lang="gu"]` CSS vars. Why: every string must be translatable.
- Music uses the official YouTube IFrame API in a hidden 1px player (`src/hooks/use-youtube-audio.ts`); never download/host the song. Why: copyright; autoplay is best-effort and the tap-to-open gate is the user gesture that starts sound.
- The couple photo must be the family's uploaded image, set in `src/components/invite/couple-photo.ts`; never generate couple images. Why: explicit family requirement.
- No backend: RSVP is a WhatsApp deep link. Why: no login or database wanted.
- All images live in `src/assets` as regular files (no `.asset.json` CDN pointers). Why: the site is also self-hosted on Netlify (`netlify.toml`, Nitro `netlify` preset), where Lovable CDN URLs don't resolve.
