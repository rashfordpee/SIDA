# UX Summary — YOUreka SIDA Interactive Prototype

Per the human-centered-design standard (§25), this is the decision and review
record for the build-out and the accessibility/spacing remediation sweep.
It is an expert review, not usability validation with representative users.

## Primary user & task

- **Primary user:** a finance admin using PayIQue and a care coordinator (or
  front-desk agent) using ClinIQx — personas are provisional assumptions, not
  research-validated.
- **Primary task:** reach a trusted action fast from a shared shell — start in
  the Command Centre composer, finish in a structured workflow, stay informed
  from InfoNET.

## Main design decisions

| Decision | Basis | Evidence level |
| --- | --- | --- |
| One configurable Shell for all products, no per-product shells | SIDA spatial doctrine, Jakob's Law, Occam's Razor | Provisional assumption |
| Mainframe gets layout priority over fixed 272/340px side rails | Doherty Threshold, task priority (§16) | Provisional assumption |
| 4px mandatory spacing system bridged from `--sida-space-*` into Tailwind (`@theme inline`) | SKILL §17; eliminates off-ladder 6/10/14px values | Mandatory standard |
| Mainframe content fills shell width (no `max-w` cap); 20px mobile gutters | §16 canonical grids: 412×916 mobile / 1440 desktop | Mandatory standard + assumed audience |
| Keep left rail/drawer on mobile + document the deviation | Project spatial doctrine vs §16 bottom-nav default | Project constraint (deviation recorded) |
| Composer + expert workflows (hybrid law) | SIDA hybrid law | Provisional assumption |
| Search fields filter mock rows (not inert), with empty state | All visible controls must work (§25) | Governing standard |
| Workflow close requires confirmation when data is entered | Destructive-action confirmation (§10) | Mandatory standard |
| Mock/AI-adjacent disclosure under the composer | §24 AI features; trust | Mandatory standard |

## Assumptions

- Users understand "YOUreka" as the product family and the three regions by
  position and header labels; unvalidated without user testing.
- Touch usage dominates on mobile; the left drawer and composer are reachable.
- Remainder of audit items below are internally consistent with the standard.

## Trade-offs

| Trade-off | Chosen | Watch for |
| --- | --- | --- |
| Rail-as-hamburger vs bottom nav | Left rail/drawer (project doctrine) | Discoverability at first launch; needs a one-time explanation |
| `max-w` removed from centre | Fills width | Long lines on ultrawide — revisit ≥1600px |
| 44px targets vs density | 44px wins for primary/icon controls | Compact advisory chips remain below target (decorative) |
| Shadows kept on composer, cards, list, toast | Reduction of shadows elsewhere | Aesthetic-Usability trade-off |

## Accessibility checks (static)

- Focus trap + autofocus + restore in `Drawer`/`Dialog`.
- Toasts: top placement, `role="status"` `aria-live="polite"`, 44px dismiss.
- Touch targets bumped to ≥44px for interactive icon/back/edit/close controls.
- Microtype removed (10/11px → 12px).
- Non-color unread cue (dot) added next to tinted cards.
- `aria-describedby`/`aria-invalid` wired in `TextInput`, `Select`, `TextArea`.
- `title` attrs expose full truncated values in list rows.
- Focus-first-invalid on submit; double-submit guard while processing.
- Contrast: **measured programmatically (WCAG 2.1 AA)** — text tokens
  `primary`/`secondary`/`tertiary` pass ≥4.5:1 on every surface in light and
  dark themes; primary-button white-on-accent passes ≥4.5:1 for both products
  (accent bases darkened to `#0d7c43` PayIQue / `#1479b6` ClinIQx; light
  tertiary → `#6a707d`, dark tertiary → `#87909e`). Status tokens confirmed
  icon/dot-only usage (≥3:1 graphical requirement), disabled token exempt.
- Keyboard: Tab order maintained, Escape closes overlays, reduced-motion +
  focus-visible asserted at token level.

## Responsive checks

- Tested structurally at 360 base; recomputed with 20px mobile margins, uncapped
  mainframe, and a scroll-hiding FAB.
- **Not yet opened at 412×916, tablet P/L, 1440×1024, or 200% zoom** —
  requires a live browser pass; flagged in limitations.

## Persona evaluation

Expert persona review only (no representative users tested).

- **First-time user:** Pass (provisional) — composer guides via suggestions;
  view states understood by position.
- **Returning user:** Pass (partial) — hot actions + Continue work reduce
  friction; decide about draft persistence unproven.
- **Keyboard-only user:** Partial — focus/escape restored; focus-trap verified
  only statically.
- **Screen-reader user:** Partial — semantics present; full pass requires
  screen-reader run.
- **Low-vision / zoom 200%:** Not tested.
- **Reduced-motion:** Pass at token level.

## Remaining risks

- Contrast audit complete for text and accent tokens (see Accessibility
  checks); live browser viewport sweeps + real screen-reader run outstanding.
- Drawer navigation deviation requires a visible "why" in-copy at first run.
- Live browser viewport sweeps + real screen-reader run outstanding.
- Mock search is substring-only; no debouncing, no index.

## Prototype limitations

Everything is mock: products, transactions, appointments, patients, receipts,
health records. No backend, real auth, real processing, or medical data. The
composer is predefined matching, not AI, and says so to the user.

## Decisions requiring designer approval

1. Bottom-nav deviation accepted? (currently documented deviation per doctrine)
2. Ultrawide content width strategy (≥1600px)