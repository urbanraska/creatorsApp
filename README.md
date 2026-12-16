# Creators.app — Login & Bookings

A pixel-matched implementation of the **login / onboarding** and **Bookings** flows from the PurpleMerit Full Stack Developer assignment Figma. It is a front-end build: auth and data are mocked in the browser, so no backend or environment variables are needed.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · React Hook Form + Zod

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## What's built

| Flow | Screens |
| --- | --- |
| **Login & sign-up** | Landing, email / phone / OTP / password sign-in, password reset, create password, complete profile (with photo crop), website preview & customise |
| **Availability** | Weekly hours (inline editor, copy to other days), unavailable days (calendar range modal), booking rules, barter, save with toast, unsaved-changes guard |
| **Bookings** | First-time intro, dashboard with stats, call requests, upcoming calls, next/live call card |
| **Requests** | Request details side panel, decline modal (reason, note, booking link), refund toast with Undo, cancel all upcoming calls |
| **Call notifications (any page)** | "Starts in 10 min" and "Call started" toasts, with Remind me / Open lobby / Join now |

Placeholders (Figma frames not yet supplied): Home, Call lobby, Past calls, Schedule a brand call, AI agent activity, Pricing.

## Try it

Auth is mocked in `localStorage`.

- **Existing account:** `aanya@example.com` / `Password@123` → goes straight to `/bookings`
- **Existing phone:** `+91 98765 43210`, OTP `123456`
- **New account:** any other email or phone → `/profile` → `/website` → `/bookings`
- Username `aanya` shows as taken (with suggestions). Photo upload accepts PNG/JPG under 5 MB.

**Bookings** shows the first-time intro until availability has been saved once, then switches to the dashboard.

**Previewing call states** — add a query param to any app URL (remembered for the session):

| URL | State |
| --- | --- |
| `/bookings?call=none` | Call is hours away: "Opens at 3:50 PM", join disabled |
| `/bookings?call=soon` | Join window open: "Starts in 8 min", Join + toast |
| `/bookings?call=live` | Call started: red "Join now" + toast |

Without a param, today's call starts 8 minutes after your first visit and moves through these states in real time.

## Project structure

```
src/
  app/            routes — (auth)/, profile, website, home, bookings/{availability,lobby,past,…}
  components/
    ui/           reusable primitives (Button, Modal, SidePanel, Popover, Toast, Text, fields…)
    app/          app shell: Sidebar, AppShell, PageHeader, NavGuard (unsaved-changes guard)
    auth/         login & sign-up steps
    availability/ availability tab components
    bookings/     dashboard, request card/panel, decline modal, upcoming list
    notifications/ global call toasts
  lib/            schemas (Zod), mock auth, availability & booking stores, call clock
```

## Implementation notes

- **Validation:** every form uses React Hook Form with Zod schemas in `src/lib/schemas.ts` (email, Indian mobile, password strength, OTP, name/username rules, photo type/size, unavailable-date ranges). Server-style errors are set with `setError`.
- **Reusable UI:** one `Button` (tones/sizes), one `Modal` (sizes/backdrops), plus `SidePanel`, `Popover`, `Toast`, `Pill`, `Avatar`, `SegmentedTabs` and a `Text` type scale. Components contain no one-off colours.
- **Design tokens:** colours, fonts and shadows live in `@theme` in `src/app/globals.css`.
- **Responsive:** layouts hold down to 350 px wide; modals scroll internally and lock page scroll.
- **State:** small external stores (`useSyncExternalStore`) for the creator profile and call clock; route guards redirect on direct access to protected pages.
- **Mock data:** requests and upcoming calls are seeded in `src/lib/bookings.ts`.

## Deployment

Standard Next.js app — import the repo into Vercel with the default settings (no environment variables required).