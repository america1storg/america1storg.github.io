# Seasonal Campaigns (Holiday Pages)

Temporary holiday pages, such as Christmas giving, July 4 support for veterans, or Easter service. Each campaign has a start and end date. While it is live, the site shows three things:

1. A **banner** at the top of the home page with a button to the campaign page.
2. A **tab in the nav bar** (desktop and mobile).
3. The **campaign page** at `/holidays/<slug>`, with its own social share image.

When the end date passes, all three disappear on their own. No deploy is needed. After the end date the page returns "not found".

**Current campaign:** Christmas 2026, live Dec 1 to Dec 31, 2026, at `/holidays/christmas`. Its file is `lib/seasonal/campaigns/christmas-2026.ts`.

**Quick links:**
- [After the holiday: getting the site back to how it was](#after-the-holiday-getting-the-site-back-to-how-it-was)
- [Doing this again for another holiday](#doing-this-again-for-another-holiday)

---

## After the holiday: getting the site back to how it was

Choose one of the four levels below. Levels 1 to 3 keep the holiday system so it can be reused. Level 4 removes it completely.

### Level 1: Do nothing (default)

At the end date (for Christmas 2026, the end of Dec 31 in every U.S. time zone), the site goes back to how it was on its own:

- The home page banner is gone.
- The nav bar tab is gone.
- `/holidays/christmas` shows "not found".

The code stays in the repo, unused, ready for next year. After the next deploy, the Christmas page also drops out of the sitemap.

**How to check:** open the home page and confirm there is no Christmas banner or "Christmas Giving" tab. Then open `/holidays/christmas` and confirm it shows "not found".

### Level 2: Turn it off early

To end the campaign before Dec 31, open `lib/seasonal/campaigns/christmas-2026.ts` and set `endsAt` to a time that has already passed:

```ts
endsAt: '2026-12-20T00:00:00-07:00',
```

Then commit and deploy. The banner, tab and page turn off as soon as that time is reached.

### Level 3: Delete the Christmas campaign and keep the system

Do this once the campaign has ended and you no longer need its content.

1. Delete `lib/seasonal/campaigns/christmas-2026.ts`.
2. In `lib/seasonal/index.ts`, remove its import and take it out of the list:
   ```ts
   import { christmas2026 } from './campaigns/christmas-2026';   // delete this line
   export const CAMPAIGNS: SeasonalCampaign[] = [christmas2026];  // becomes []
   ```
3. Delete its share image: `public/og/christmas-2026.png`.
4. Run `npm run build` to confirm the site still builds.

Keep the Christmas look (`components/seasonal/themes/christmas/`) if you might reuse it next year. It does nothing unless a campaign uses it.

### Level 4: Remove the whole system (return the code to how it was before)

Use this only if you never want holiday pages again.

**Option A, with git (simplest):** all of this work went in as one change. Find it and undo it:

```bash
git log --oneline -- lib/seasonal          # find the commit that added the holiday system
git revert <commit>                        # if it was merged as a single (squashed) commit
git revert -m 1 <merge-commit>             # if it was merged with a merge commit
```

If later commits changed the same files, git may ask you to resolve conflicts. In that case, use Option B.

**Option B, by hand:**

1. Delete these folders and files:
   - `lib/seasonal/`
   - `components/seasonal/`
   - `app/holidays/`
   - `public/og/`
   - `scripts/render-share-image.mjs`
   - `docs/SEASONAL_CAMPAIGNS.md` (this file), and its links in `README.md`, `DOCUMENTATION_MAP.md` and `docs/QUICK_REFERENCE.md`
2. In `app/page.tsx`, remove the import and the banner:
   ```tsx
   import { SeasonalBanner } from '@/components/seasonal/SeasonalBanner';
   ...
             {/* Seasonal campaign banner (shows only while a campaign is live) */}
             <SeasonalBanner />
   ```
3. In `components/Navigation.tsx`, remove the import and both nav links:
   ```tsx
   import { SeasonalNavLink } from './seasonal/SeasonalNavLink';
   ...
                 <SeasonalNavLink variant="desktop" pathname={pathname} isDark={isDark} />
   ...
                 <SeasonalNavLink
                   variant="mobile"
                   pathname={pathname}
                   isDark={isDark}
                   onNavigate={() => setMobileMenuOpen(false)}
                 />
   ```
4. In `app/sitemap.ts`, remove the import and the two campaign lines:
   ```ts
   import { CAMPAIGNS, isCampaignLive, campaignPath } from '@/lib/seasonal';
   ...
       // Seasonal campaign pages, only while live
       ...CAMPAIGNS.filter((c) => isCampaignLive(c)).map(campaignPath),
   ```
5. Run `npm run lint` and `npm run build`. Both should pass with no errors about `seasonal`. To confirm nothing still points at the system, run `grep -rn "seasonal" app components lib`; it should find nothing.

Nothing else in the site was changed. There are no database tables, environment variables, feature flags or packages to undo.

---

## Doing this again for another holiday

Example: a July 4 page to support veterans. Plan about a week before the start date.

### Checklist

1. **Gather the content.** You need the heading, subheading, banner text, nav tab label (1 or 2 words), disclaimer, and the list of links. Each link needs a title, URL, short description and section.
2. **Create the campaign file.** Copy `lib/seasonal/campaigns/christmas-2026.ts` to a new file, for example `lib/seasonal/campaigns/july4-2027.ts`, and change:
   - `slug`: the address, e.g. `'july-4'` makes `/holidays/july-4`
   - `startsAt` and `endsAt`: the live window (see [Dates](#dates))
   - `navLabel`, `banner`, `page` and `sections`: the words and links
   - `theme`: which look to use (step 4)
   - `shareImage`: set in step 5
3. **Add it to the list.** In `lib/seasonal/index.ts`, import it and add it to `CAMPAIGNS`:
   ```ts
   import { july4_2027 } from './campaigns/july4-2027';
   export const CAMPAIGNS: SeasonalCampaign[] = [christmas2026, july4_2027];
   ```
4. **Pick or make a look.**
   - To reuse a look, set `theme: 'christmas'` or another existing key.
   - To make a new look, copy `components/seasonal/themes/christmas/` to a new folder, such as `themes/patriotic/`, and redesign it. Each theme provides:
     - `Page`: the page body
     - `Banner`: the home-page banner
     - `NavIcon`: the icon beside the nav tab
     - `ShareCard`: the 1200x630 social share design (optional)

     Then add the new key to `SeasonalThemeKey` in `lib/seasonal/types.ts` and register it in `components/seasonal/themes/index.ts`. Text and links always come from the campaign file, so the design and the content stay separate.
5. **Make the share image** (see [Social share image](#social-share-image)) and set `shareImage` in the campaign file.
6. **Preview it before launch.** Run `npm run dev` and open `/holidays/<slug>?preview`. The page works before its start date only with `?preview`. The banner and nav tab show only during the live window.
7. **Check and deploy.** Run `npm run lint` and `npm run build`, open a pull request, and merge it before the start date. The campaign turns on by itself at `startsAt`.
8. **Afterwards**, follow [After the holiday](#after-the-holiday-getting-the-site-back-to-how-it-was).

### Dates

Write dates in ISO 8601 with an explicit UTC offset.

- **Start:** midnight Eastern on the first day, e.g. `'2027-06-28T00:00:00-04:00'`. Use `-04:00` in summer (daylight time) and `-05:00` in winter.
- **End:** midnight Hawaii time on the day *after* the last day, e.g. `'2027-07-06T00:00:00-10:00'`. That keeps the campaign live until the last day is over in every U.S. time zone.
- If two campaigns' windows overlap, the first one in `CAMPAIGNS` wins.

### Social share image

When someone shares a campaign page link on Facebook, X, LinkedIn or in a text message, the preview shows the campaign's own share image. Every other page keeps the site's default image (`public/og-default.png`).

To make or update the PNG:

1. Start the dev server: `npm run dev`
2. Run `node scripts/render-share-image.mjs <slug> public/og/<name>.png`, for example `node scripts/render-share-image.mjs christmas public/og/christmas-2026.png`.
3. Set `shareImage: { path: '/og/<name>.png', alt: '...' }` in the campaign file.

The script uses Google Chrome. Set `CHROME_PATH` if Chrome isn't installed in the usual macOS location, and `BASE_URL` if the dev server isn't on port 3000. To see the design in a browser, open `/holidays/<slug>/share-card` while the dev server is running. That preview never works on the live site.

Facebook, X and LinkedIn cache previews. If a link was shared before the image was added or changed, refresh it in the Facebook Sharing Debugger (developers.facebook.com/tools/debug) or the LinkedIn Post Inspector.

---

## How it works (reference)

| File | What it is |
|---|---|
| `lib/seasonal/campaigns/<name>.ts` | One campaign: dates, nav label, banner text, page text, cards, share image |
| `lib/seasonal/index.ts` | The list of campaigns (`CAMPAIGNS`) and date helpers |
| `lib/seasonal/types.ts` | The campaign shape |
| `components/seasonal/themes/<theme>/` | A look: its page design, home banner, nav icon, share card, art and fonts |
| `components/seasonal/themes/types.ts` | What a theme must provide (`SeasonalTheme`) |
| `components/seasonal/themes/index.ts` | The list of themes |
| `components/seasonal/SeasonalCampaignPage.tsx` | The shared shell: nav, the theme's page, footer, external-link dialog |
| `components/seasonal/SeasonalBanner.tsx` | The home-page banner |
| `components/seasonal/SeasonalNavLink.tsx` | The nav tab |
| `components/seasonal/SeasonalShareCard.tsx` | Shows the theme's share card for the render script |
| `app/holidays/[slug]/page.tsx` | The campaign page route, including its share image settings |
| `app/holidays/[slug]/share-card/page.tsx` | Development-only preview of the share image (404 in production) |
| `scripts/render-share-image.mjs` | Saves the share image preview as a PNG |
| `public/og/<name>.png` | Each campaign's social share image |

The rest of the site has only three hooks into this system: `<SeasonalBanner />` in `app/page.tsx`, `<SeasonalNavLink />` (desktop and mobile) in `components/Navigation.tsx`, and one line in `app/sitemap.ts`. Each one shows nothing when no campaign is live.

### Notes

- The banner and nav tab check the date in the visitor's browser after the page loads, because the home page is prerendered at build time. They can appear a moment after the rest of the page.
- The sitemap is built at deploy time, so it lists a campaign that was live at the last deploy until the next deploy.
- Card links open through the same "leaving the site" confirmation (`ExternalLinkModal`) as the Get Involved page.
- Animations (snow, sleigh, twinkling stars) turn off for visitors who have reduced motion turned on in their device settings.
