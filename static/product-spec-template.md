# Product Spec Template

Fill this file in, save it as `<product-slug>.product.md`, and hand it to your
AI agent with the prompt in SIDA's *Building with AI* docs. The agent turns it
into a registered SIDA product.

The template has two parts. **Part B** becomes the product registration
(`DraftProductConfig` — validated by `validateProduct`, so every rule quoted
below is enforced, not advisory). **Part A** becomes the public landing page
(`LandingContent` — a separate structure the agent wires alongside registration).

Landing comes first (chronological order): authors decide the public story before the shell registration.

> Replace every `⟦…⟧` blank. Delete nothing — if a section doesn't apply, write
> `None` so the agent knows it was a choice, not an omission.

---

> Copy you write into this spec follows the SIDA structure rule: one heading
> per idea, lists over prose, no subheading for a single short paragraph.
> Related content lives in a container; spacing comes from the 4px ladder
> and whitespace beats density when the reader has to think.
> The agent building your product follows the same rules when it writes your
> landing copy, help text, and error messages.

## Part A — Landing page content

### A1. Basics

| Field | Value |
|---|---|
| `product` | `⟦same slug as B1 id⟧` |
| `name` | `⟦display name⟧` |
| `monogram` | `⟦single letter⟧` |
| `brand` | `⟦e.g. My Product, a YOUreka product⟧` |
| `byline` | `⟦e.g. by YOUreka⟧` |
| `accentClass` | `⟦sida-product-<slug> — the agent wires this to the B2 scope⟧` |

### A2. Landing nav

Top-level destinations (ids must match page ids in A5):

```text
- id: ⟦e.g. about⟧  label: ⟦e.g. About⟧
- id: ⟦e.g. services⟧  label: ⟦e.g. Services⟧
- id: ⟦e.g. info⟧  label: ⟦e.g. Info⟧
```

Sign-in button: label `⟦Sign in⟧`, variant `ghost`.
Get-started button: label `⟦Get started⟧`, variant `primary`.
(Both link to `/app` — the shell path on your domain. The agent wires this;
just confirm the labels. `/?launch=<slug>` is demo-only multi-product hosting.)

### A3. Hero

Repeat per slide (the slides are the carousel — no separate carousel mode):

```text
Slide 1:
  Title: ⟦e.g. Payments, made simple.⟧
  Description: ⟦1–2 sentences, or omit⟧
  Media: ⟦image / video⟧
  Image key / Video URL: ⟦semantic image key (not a URL) or video URL⟧
  Alt: ⟦alt text⟧
  CTA 1: label ⟦…⟧ → href ⟦…⟧
  CTA 2: label ⟦…⟧ → href ⟦…⟧ (or omit)
Slide 2:
  (copy the block above)
```

(The agent resolves image keys to real assets — your job is words + alt text, not files. Mobile placement stays after-copy unless the agent has reason to change it.)

### A4. Trust strip (optional — write `None` to skip)

Up to 4 items. Values must be verified — never manufactured. Use `—` until real
data exists (the agent will keep the placeholder).

```text
- value: ⟦e.g. 24,812 (or —)⟧  label: ⟦e.g. Active users⟧
- value: ⟦…⟧  label: ⟦…⟧
```

### A5. Inner pages

Standard set: **About, Features (or Services), FAQ, Contact, Privacy, Terms**.
Repeat the block per page; drop any that doesn't apply (write `None`).

```text
Page id:    ⟦e.g. about — must match an A2 destination id for linked pages⟧
Label:      ⟦e.g. About⟧
Title:      ⟦e.g. About My Product⟧
Intro (1–2 sentences): ⟦…⟧
Body paragraphs: ⟦one per line…⟧
Sections (optional, repeat as needed):
  Heading: ⟦…⟧
  Body:    ⟦…⟧
Accordion (for FAQ — questions as headings): ⟦yes / no⟧
```

### A6. Footer

A flat row of links at the bottom of the landing. Brand line and copyright
are added automatically — authors list links only. Write `None` for no links.

```text
Footer links:
  - ⟦FAQ⟧ → ⟦/faq⟧
  - ⟦Help Centre⟧ → ⟦https://help.example.com⟧
```

## Part B — Product registration

### B1. Identity

| Field | Value | Rule (enforced) |
|---|---|---|
| `id` | `⟦lowercase-slug, e.g. my-product⟧` | Non-empty string. Any slug is allowed for new products. |
| `name` | `⟦Display name, e.g. My Product⟧` | Non-empty string. |
| `monogram` | `⟦Single letter, e.g. M⟧` | Non-empty string. Shown where space is tight. |
| `brand` | `⟦e.g. My Product, a YOUreka product⟧` | Non-empty string. |
| `tagline` | `⟦One-line description of the product's focus⟧` | Non-empty string. |
| `accentLabel` | `⟦e.g. Teal accent — label for the presentation controls⟧` | Non-empty string. Note: this is a *label*, not a color (see B2). |
| `members` | `⟦number, 0 if unknown⟧` | Number ≥ 0. |
| `logo` | Lucide icon name: `⟦e.g. wallet⟧` | Must be a real lucide-svelte icon — the agent maps the name to an import. |

### B2. Accent color preference

SIDA has no "accent color" field — the visual accent is a `product-*` CSS scope.
State your preference and the agent handles the rest:

- Preferred accent color (hex): `⟦e.g. #0E7C5B⟧`
- Closest existing product accent it should reuse if a new scope isn't justified: `⟦payique / cliniqx / unical / 1school⟧`
- Rule for the agent: reuse the nearest existing scope when close; otherwise add
  a new `product-<id>` token scope following the "Give your product its accent"
  section in SIDA's *Building with AI* docs (8 light tokens + 4 dark overrides).

### B3. Navigation (at least one group, each with at least one item)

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
describe each custom view under B6.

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

### B4. Hot actions (may be empty — write `None` if so)

Each: `id`, `label` (the shortcut text shown in the command centre).
Commands are wired by the developer alongside `registerIntents` — authors
provide labels only, never command strings.

```text
- id:      ⟦e.g. send-money⟧
  label:   ⟦e.g. Send money⟧
```

### B5. Profile fields (optional — write `None` if so)

Extra product-specific rows on the Profile page. Each: `label` (non-empty),
`value` (string).

```text
- label: ⟦e.g. Account number⟧
  value: ⟦e.g. 0123456789⟧
```

### B6. Custom views (only if B3 omits `pageId` anywhere)

For each custom view: its nav `id`, a title, a one-paragraph description of what
the page shows and does, and the key data it displays (mock data is fine —
SIDA is a front-end scaffold; the agent will note where real data plugs in).

```text
View id: ⟦must match the nav item id in B3⟧
Title:   ⟦…⟧
What it shows: ⟦…⟧
Key data: ⟦…⟧
```

---

---

*Validation: the agent runs `validateProduct` on Part B — any blank or invalid
value fails loudly with the exact field named. Part A is content — the agent
checks every B2 destination id has a matching B5 page.*
