# Prototypes

Sandbox where feature and UI prototypes for Manny Criado get built. Next.js (App Router), TypeScript, React 19, and Tailwind CSS 4. Dark is the default theme.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
```

## Add a prototype

Every prototype ships as a **draft pull request on its own branch**. Prototype work does not land straight on `main`.

1. Create a branch.
2. Add a folder at `app/prototypes/<slug>/` with the prototype component.
3. Add a row to `app/prototypes/registry.ts` (`slug`, `title`, `summary`, `status`, `added`).
4. Register the component in `app/prototypes/views.tsx` under the same slug.
5. Open a draft pull request.

The index lists whatever is in the registry. `app/p/[slug]/page.tsx` renders that view inside the shared `Shell`. An unknown slug calls `notFound()`.

`starter-kit` is the reference for the shared components in `components/`: `Button`, `Card`, `Input`, `Badge`, `Shell`, and `ThemeToggle`.

`main` holds the sandbox: tokens, shared components, and the index. No secrets, no customer data, and no deploys from this repo.

## Theme

`ThemeToggle` writes `mc-theme` in `localStorage` and sets `html[data-mc="light"]` for the light theme. Dark is the default. A script in the root layout applies the saved choice before paint. The theme does not follow `prefers-color-scheme`.

## Tokens

`design/tokens.json` and `design/tokens.css` are copied from [mannycriado/mannycriado-design-system](https://github.com/mannycriado/mannycriado-design-system) (`tokens/`). `design/tokens.ts` re-exports the JSON for TypeScript.

`app/globals.css` maps those CSS variables into the Tailwind theme: surface, ink, chili, the chrome ramp, display and UI fonts, the type scale, card and control radii, shadows, and the spacing scale. Spacing steps `1` through `9` are the token scale (4, 8, 12, 16, 24, 32, 48, 64, 96), so `p-5` is 24px. `desktop:` starts at 900px.

Fonts load through `next/font`: Schibsted Grotesk (display, 700 and 800), Arimo (UI and body), Geist Mono (labels), and Caveat (hand notes).

### Token files and DESIGN-SYSTEM.md

`DESIGN-SYSTEM.md` in the design-system repo is a later write-up (version 4, Nov 9, 2026). The token files are v2.1 (`tokens.json`) and v2.2 (`tokens.css`), dated Nov 5, 2026. When they disagree, follow the token files.

| Topic | Token files | DESIGN-SYSTEM.md |
| --- | --- | --- |
| Default theme | Dark. Light is `html[data-mc="light"]`, stored as `mc-theme`. | Light is the default. |
| Hand font | Caveat | Rock Salt |
| Dark surface / raised | `#222222` / `#2A2A2A` | `#1C1C1E` / `#2C2C2E` |
| Radii | chip 10, pill 14, button 19, card 20, hero 28, sheet 32 | tag 8, chip 12, control 12, pill 12, button 16, media 16, card 20, panel 24, hero and sheet 24 |
| Button sizes | Regular 50px / radius 19, compact 38px / radius 15 | Regular 50px / radius 16, control 44px / radius 12. Compact 38px is defined and unused. |
| Phone breakpoint | 719px | 560 and under |
| Motion | `--ease-out` is `cubic-bezier(.16,1,.3,1)` | That curve is assigned to icons. UI uses `cubic-bezier(.2,.8,.2,1)`. |
| Shadow names | `--sh-pop`, `--sh-bar`, `--sh-card`, `--sh-card-hover` | `--sh-float` in place of `--sh-bar` |

The copied `tokens.css` still says DESIGN-SYSTEM.md is the source of truth. That sentence stays, because the file is a copy. In this repo the token files win.

## Layout

```
app/page.tsx                    index of prototypes
app/p/[slug]/page.tsx           prototype route
app/prototypes/registry.ts      list
app/prototypes/views.tsx        slug to component
app/prototypes/starter-kit/     example prototype
components/                     Button, Card, Input, Badge, Shell, ThemeToggle
design/                         tokens.json, tokens.css, tokens.ts
```
