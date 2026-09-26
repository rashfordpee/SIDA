# Product Spec Template

Fill this file in, save it as `<product-slug>.product.md`, and hand it to your
AI agent with the prompt in SIDA's *Building with AI* docs. The agent turns it
into a registered SIDA product.

The template has two parts. **Part A** becomes the product registration
(`DraftProductConfig` — validated by `validateProduct`, so every rule quoted
below is enforced, not advisory). **Part B** becomes the public landing page
(`LandingContent` — a separate structure the agent wires alongside registration).

> Replace every `⟦…⟧` blank. Delete nothing — if a section doesn't apply, write
> `None` so the agent knows it was a choice, not an omission.

---

## Part A — Product registration

### A1. Identity

| Field | Value | Rule (enforced) |
|---|---|---|
| `id` | `⟦lowercase-slug, e.g. my-product⟧` | Non-empty string. Any slug is allowed for new products. |
| `name` | `⟦Display name, e.g. My Product⟧` | Non-empty string. |
| `monogram` | `⟦Single letter, e.g. M⟧` | Non-empty string. Shown where space is tight. |
| `brand` | `⟦e.g. My Product, a YOUreka product⟧` | Non-empty string. |
| `tagline` | `⟦One-line description of the product's focus⟧` | Non-empty string. |
| `accentLabel` | `⟦e.g. Teal accent — label for the presentation controls⟧` | Non-empty string. Note: this is a *label*, not a color (see A2). |
| `members` | `⟦number, 0 if unknown⟧` | Number ≥ 0. |
| `logo` | Lucide icon name: `⟦e.g. wallet⟧` | Must be a real lucide-svelte icon — the agent maps the name to an import. |

### A2. Accent color preference

SIDA has no "accent color" field — the visual accent is a `product-*` CSS scope.
State your preference and the agent handles the rest:

- Preferred accent color (hex): `⟦e.g. #0E7C5B⟧`
- Closest existing product accent it should reuse if a new scope isn't justified: `⟦payique / cliniqx / unical / 1school⟧`
- Rule for the agent: reuse the nearest existing scope when close; otherwise add
  a new `product-<id>` token scope following the "Give your product its accent"
  section in SIDA's *Building with AI* docs (8 light tokens + 4 dark overrides).

### A3. Navigation (at least one group, each with at least one item)

Repeat the item block as needed. Rules (enforced): group `id`/`label` non-empty;
item `id`/`label`/`icon` non-empty; `icon` must exist in SIDA's icon registry;
`pageId`, when given, must exist in the page registry.

Valid icon names include: `home`, `credit-card`, `send-horizontal`,
`arrow-left-right`, `wallet`, `users`, `receipt-text`, `chart-no-axes-column`,
`settings`, `scan-line`, `file-down`, `hourglass`, `calendar-days`,
`person-standing`, `heart-pulse`, `stethoscope`, `building`, `clipboard-list`,
`calendar-clock`, `bug`, `megaphone`, `shield-alert`, `lock`, `shield-check`,
`fingerprint`, `user-check`, `arrow-right`. (If you need one not listed, say so —
the agent extends the registry.)

Valid `pageId` values today: `transactions`, `appointments`, `patients`,
`governance`. Omit `pageId` for views the agent should scaffold as new, and
describe each custom view under A6.

```text
Group 1:
  id:    ⟦e.g. main⟧
  label: ⟦e.g. Main⟧
  Items:
    - id:    ⟦e.g. home⟧
      label: ⟦e.g. Home⟧
      icon:  ⟦e.g. home⟧
      pageId: ⟦one of the four above, or omit⟧
      badge:  ⟦number, or omit — shows until first visit⟧

    - id:    ⟦…⟧
      label: ⟦…⟧
      icon:  ⟦…⟧
      pageId: ⟦…⟧

Group 2:
  (copy the block above, or write None)
```

### A4. Hot actions (may be empty — write `None` if so)

Each: `id`, `label`, `icon` (registry name, enforced), `command` (non-empty
string the command centre resolves, e.g. `make-payment`).

```text
- id:      ⟦e.g. send-money⟧
  label:   ⟦e.g. Send money⟧
  icon:    ⟦e.g. send-horizontal⟧
  command: ⟦e.g. make-payment⟧
```

### A5. InfoNET seed items (may be empty — write `None` if so)

Each: `id`, `kind` (exactly `news` | `notice` | `alert` — enforced),
`headline`, `summary`, `timestamp` (all non-empty, enforced).
Unread counts derive automatically — do not specify them.

> Boundary note for the agent: these seeds are the consumer's InfoNET content.
> The Content Editor UI (`InfoNetEditor`, `InfoNetAdminList`) ships in the
> package and mounts at the host's own `/admin` routes — promise it as
> installed, not copied. See "Mount the CMS" in *Building with AI*.

```text
- id:        ⟦e.g. welcome-01⟧
  kind:      ⟦news / notice / alert⟧
  headline:  ⟦…⟧
  summary:   ⟦…⟧
  timestamp: ⟦e.g. 2h ago⟧
```

### A6. Profile fields (optional — write `None` if so)

Extra product-specific rows on the Profile page. Each: `label` (non-empty),
`value` (string).

```text
- label: ⟦e.g. Account number⟧
  value: ⟦e.g. 0123456789⟧
```

### A7. Custom views (only if A3 omits `pageId` anywhere)

For each custom view: its nav `id`, a title, a one-paragraph description of what
the page shows and does, and the key data it displays (mock data is fine —
SIDA is a front-end scaffold; the agent will note where real data plugs in).

```text
View id: ⟦must match the nav item id in A3⟧
Title:   ⟦…⟧
What it shows: ⟦…⟧
Key data: ⟦…⟧
```

---

## Part B — Landing page content

### B1. Basics

| Field | Value |
|---|---|
| `product` | `⟦same slug as A1 id⟧` |
| `name` | `⟦display name⟧` |
| `monogram` | `⟦single letter⟧` |
| `brand` | `⟦e.g. My Product, a YOUreka product⟧` |
| `byline` | `⟦e.g. by YOUreka⟧` |
| `accentClass` | `⟦product-<slug> — the agent wires this to the A2 scope⟧` |

### B2. Landing nav

Top-level destinations (ids must match page ids in B5):

```text
- id: ⟦e.g. about⟧  label: ⟦e.g. About⟧
- id: ⟦e.g. services⟧  label: ⟦e.g. Services⟧
- id: ⟦e.g. info⟧  label: ⟦e.g. Info⟧
```

Sign-in button: label `⟦Sign in⟧`, variant `ghost`.
Get-started button: label `⟦Get started⟧`, variant `primary`.
(Both link to `/app` — the shell path on your domain. The agent wires this;
just confirm the labels. `/?launch=<slug>` is demo-only multi-product hosting.)

### B3. Hero

```text
Title (one line): ⟦e.g. Payments, made simple.⟧
Description (1–2 sentences): ⟦…⟧
Primary CTA:   label ⟦…⟧  → ⟦/app or a page path⟧  (variant: primary)
Secondary CTA: label ⟦…⟧  → ⟦…⟧  (variant: secondary, or omit)
Media mode: ⟦image / video / carousel⟧
```

- `image`: describe the picture `⟦…⟧` + alt text `⟦…⟧` (+ focal point, e.g. `center`, or omit).
- `video`: describe the clip `⟦…⟧` + poster description `⟦…⟧` + alt text `⟦…⟧`.
- `carousel`: repeat this block per slide (2–4 slides): slide `id`, `heading`,
  `copy` (1–2 sentences), CTA (label → target), image description + alt text.
- Mobile placement: media `⟦before-copy / after-copy⟧` (default: after-copy).

(The agent resolves media to real assets — your job is words + alt text, not files.)

### B4. Trust strip (optional — write `None` to skip)

Up to 4 items. Values must be verified — never manufactured. Use `—` until real
data exists (the agent will keep the placeholder).

```text
- value: ⟦e.g. 24,812 (or —)⟧  label: ⟦e.g. Active users⟧
- value: ⟦…⟧  label: ⟦…⟧
```

### B5. Inner pages

Standard set: **About, Features (or Services), FAQ, Contact, Privacy, Terms**.
Repeat the block per page; drop any that doesn't apply (write `None`).

```text
Page id:    ⟦e.g. about — must match a B2 destination id for linked pages⟧
Label:      ⟦e.g. About⟧
Title:      ⟦e.g. About My Product⟧
Intro (1–2 sentences): ⟦…⟧
Body paragraphs: ⟦one per line…⟧
Sections (optional, repeat as needed):
  Heading: ⟦…⟧
  Body:    ⟦…⟧
Accordion (for FAQ — questions as headings): ⟦yes / no⟧
```

### B6. Footer

Repeat per column (2–4 columns):

```text
Column title: ⟦e.g. Product⟧
Links (label → target):
  - ⟦About⟧ → ⟦/about⟧ (landing lives at your domain root; sub-pages are top-level paths)
  - ⟦…⟧ → ⟦…⟧
```

---

*Validation: the agent runs `validateProduct` on Part A — any blank or invalid
value fails loudly with the exact field named. Part B is content — the agent
checks every B2 destination id has a matching B5 page.*
