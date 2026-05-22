# Web3 Pay — design system

This document describes the **visual and interaction language** for the app. Implementation lives mainly in `src/styles/index.css` (tokens + utilities) and shared UI under `src/components/ui/`.

**Tailwind v4:** Do not `@apply` other custom utilities from the same file (e.g. `glass-premium` inside `surface-card`). Inlined equivalents are used for `surface-*` and `input-well` so the compiler can resolve every `@apply`.

## Principles

- **One mobile column** (`max-w-md` in the shell): design for thumb reach, legible type, and clear hierarchy.
- **Dark neon fintech**: deep canvas, purple/cyan accents, glass surfaces—not flat gray panels.
- **Consistency over novelty**: reuse utilities and primitives before inventing new border radii or shadows.
- **Respect motion preferences**: pair `MotionConfig` / `useMotion` / `useReducedMotion` with Framer Motion so pulsing and heavy transitions back off when the user prefers reduced motion.

---

## Layout and spacing

| Utility / token | Role |
|-----------------|------|
| `page-padding` | Horizontal padding from `--spacing-page-x`, top inset respects safe area. Used by `AppShell` main content. |
| `pb-nav` | Bottom padding = dock height + `env(safe-area-inset-bottom)`. Keeps content above `BottomNav`. |
| `page-bleed` | Negative horizontal margin + matching padding so horizontal scroll rows (tabs, chips) align to the screen edge without hard-coding `-mx-6`. |
| `safe-fullscreen` | Fullscreen flows (scan, success): page insets + safe areas. |
| `section-stack` | Vertical flex column with gap from `--spacing-section` (default section rhythm). |

**Rule:** Tab screens use `page-padding` + `pb-nav` via the shell. Do not duplicate one-off `px-6 pb-28` on every page unless you are outside `AppShell`.

---

## Surfaces (cards and containers)

Pick **one** primary surface pattern per block. Combine with semantic borders (`border-neon-purple/20`, `border-neon-green/25`, etc.) when the block has a domain accent.

| Class | Radius | Use when |
|-------|--------|----------|
| **`surface-card`** | `rounded-2xl` | Default **card** chrome: list wrappers, info banners, analytics tiles, grouped settings shells (`GlassSection` inner), link rows, small summaries. |
| **`surface-panel`** | `rounded-3xl` + lift shadow | **Hero** or **primary focal** blocks: balance-style cards, monthly spend, profile header, bridge card, default `GlassCard` shell. |
| **`surface-hero`** | `rounded-3xl` + deeper shadow | Reserved for the strongest single focal on a screen (same tier as panel; use sparingly if you need a heavier lift than `surface-panel`). |
| **`surface-interactive`** | `rounded-2xl` | **Tappable list rows** (e.g. transaction rows): lighter glass, clear hover state. Not for static marketing cards. |
| **`surface-selected`** | (modifier) | Add on top of `glass-premium` / chip when something is **selected**: purple border + `shadow-neon-purple`. Used with recharge tabs, chain pickers, `SelectableGrid` card variant. |

**Supporting pieces**

- **`glass` / `glass-strong` / `glass-premium`**: building blocks; `surface-*` already layers `glass-premium` where appropriate.
- **`accent-fill`** / **`accent-fill-lg`**: absolute gradient wash for toggles or selection (match parent radius: `2xl` vs `3xl`).

**Anti-patterns**

- Avoid `rounded-2xl glass-premium border-white/[0.06]` copied inline—use **`surface-card`** (or the right `surface-*`) instead.
- Do not mix unrelated radii on the same vertical stack without intent (e.g. every sibling `rounded-3xl`); use **panel for hero**, **card for everything else** on that screen.

---

## Typography

| Class | Use |
|-------|-----|
| **`title-page`** | Main screen title when there is **no** `ScreenHeader` (e.g. History, Profile). Prefer `PageHeading` which applies this. |
| **`title-screen`** | Centered title inside **`ScreenHeader`** (stack navigation). |
| **`subtitle-page`** | One line under a page title; muted, relaxed line height. |
| **`label-overline`** | Small caps / tracking for **metric context** (e.g. month label on spend card). |
| **`stat-value`** | Large mono numbers with optional `text-glow`. |
| **Section labels** | Use `SectionTitle` / `text-xs font-semibold tracking-wide text-white/75` pattern for “Quick Actions” style section headers. |

**Body:** `text-sm` / `text-xs` with `text-muted` or `text-muted-dim` for secondary copy. Keep `font-mono` for amounts and transaction IDs.

---

## Color and gradients

- **Brand gradient (fills):** `gradient-primary` (purple → blue).
- **Accent bars (progress, bridges):** `gradient-accent-bar` (purple → cyan → blue)—do not hand-roll a third gradient for the same job.
- **Text on gradient buttons:** white; avoid low-contrast gray on `gradient-primary`.
- **Glow:** `shadow-neon-purple`, `shadow-neon-blue`, `shadow-neon-green`, `shadow-neon-fab` (FAB only). Use **one** dominant glow per viewport region.

---

## Buttons and inputs

| Component | Notes |
|-----------|--------|
| **`GradientButton`** | Primary CTAs; variants `primary` | `glass` | `outline`. Uses `useMotion` for tap scale and **`focus-ring`**. |
| **`Button`** | Secondary / ghost actions; same focus and motion behavior. |
| **`IconButton`** | Circular glass icon hits; **`touch-target`** where the shell does not already guarantee size. |
| **`FilterTabs`** | Segmented control: track + gradient active pill; keep `layoutId` unique per screen region. |
| **`input-well`** | Wrapper for **`InputField`** and **`AmountInput`**—border, glass, focus ring. Do not fork another input chrome. |

---

## Motion

- **`useMotion()`** — Returns reduced-motion-safe variants and tap props where the UI must stay explicit (buttons, grids).
- **`MotionConfig`** in `AppProviders` — Global respect for `prefers-reduced-motion`.
- **Page transitions** — Prefer `useMotion().pageTransition` on route-level `motion.div`s for consistency.
- **Ambient loops** (blur orbs, pulsing shadows) — Gate with **`useReducedMotion()`** and skip or simplify animation.

---

## Navigation and selection

- **Bottom dock:** `BottomNav` uses `glass-strong`, safe-area bottom padding, and `gradient-primary` FAB. Outer horizontal padding should track **`--spacing-page-x`** (see `BottomNav` + `page-padding`).
- **Selectable chips (recharge, recurring, chains):** Inactive = `border-white/10 glass`; active = `glass-premium` + **`surface-selected`**. Reuse this language everywhere users pick one of many options.

---

## Where to change things

| Concern | Primary file |
|----------|----------------|
| Tokens, utilities, global surfaces | `src/styles/index.css` |
| Page chrome, header back, stagger shell | `src/components/layout/FeaturePage.jsx`, `ScreenHeader.jsx`, `AppShell.jsx` |
| Shared controls | `src/components/ui/*.jsx` |
| Motion curves and variants | `src/lib/motion.js` |
| Reduced motion hook | `src/hooks/useReducedMotion.js`, `src/hooks/useMotion.js` |

---

## Checklist for new screens

1. Use **`FeaturePage`** (or the fullscreen pattern + `safe-fullscreen`) instead of bespoke padding.
2. Choose **`surface-card`** vs **`surface-panel`** up front; add **`surface-interactive`** only for lists of tappable rows.
3. Use **`PageHeading`** or **`ScreenHeader`** + **`title-page`** / **`title-screen`**—do not invent a third title style.
4. Primary CTA = **`GradientButton`**; icon actions = **`IconButton`** with **`focus-ring`**.
5. Horizontal carousels = **`page-bleed`** + `scrollbar-none` as needed.
6. Test with **reduced motion** on and with **notch / home indicator** safe areas.

This file should stay in sync when you add new first-class utilities or change the shell. If you rename a utility in CSS, update this document in the same PR.
