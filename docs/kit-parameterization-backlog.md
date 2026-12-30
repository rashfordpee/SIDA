# Kit Parameterization Backlog

Findings from the core/kit boundary pass. This pass moves product-scoped exports to `sida-design-system/kit` and keeps the component/foundation core clean; the product assumptions below are recorded for the next pass and are not fixed here.

## Candidate product-specific components

These six components stay in the root component export this pass and are candidates for extraction next pass:

- **`YrkaWorking.svelte`** — YOUreka branded "working" mark for Command Centre processing; brand-specific SVG (`components/YrkaWorking.svelte:10-21`).
- **`InfoNETCard.svelte`** — InfoNET feed card hardcodes InfoNET item kinds and labels (`components/InfoNETCard.svelte:5-23`).
- **`CommandComposer.svelte`** — Command Centre composer with command-specific placeholder, attachment/upload affordances and toasts (`components/CommandComposer.svelte:38-45`).
- **`ContextControl.svelte`** — product/context switcher control with product-scoped label/extra vocabulary (`components/ContextControl.svelte:6-20`).
- **`HotAction.svelte`** — Command Centre hot-action pill tied to the shell's command surface (`components/HotAction.svelte:4-16`).
- **`ReviewSummary.svelte`** — workflow review/confirm summary used by the reference payment/appointment flows (`components/ReviewSummary.svelte:5-22`).

## Hardcoded product assumptions — shell/

- `src/lib/sida/shell/appstate.ts:8` — `WorkflowId` hardcodes `'make-payment' | 'book-appointment'`.
- `src/lib/sida/shell/appstate.ts:41` — persistence key is the product-specific `sida:viewed-infonet`.
- `src/lib/sida/shell/appstate.ts:82-85` — `openWorkflow` whitelist hardcodes the two reference workflow ids.
- `src/lib/sida/shell/appstate.ts:121-160` — view state and detail origin are structured around the `infonet` route/channel model.
- `src/lib/sida/shell/intents.ts:5` — intent result union hardcodes the two reference workflow ids.
- `src/lib/sida/shell/intents.ts:100-105` — hardcoded "scan a payment code" response routes to the Make Payment workflow.
- `src/lib/sida/shell/intents.ts:111-115` — loose phrase regexes map to `book-appointment` and `make-payment`.
- `src/lib/sida/shell/intents.ts:120-121` — "today" always maps to the `appointments` view (ClinIQx-flavoured).
- `src/lib/sida/shell/CommandCentre.svelte:40,217,379-381` — YOUreka-branded pending reply and "Tinkering…" label.
- `src/lib/sida/shell/CommandCentre.svelte:201` — hardcoded "Shared files" chat title.
- `src/lib/sida/shell/CommandCentre.svelte:284-286` — Command Centre greeting copy ("What will you be doing today…") is fixed shell voice.
- `src/lib/sida/shell/CommandCentre.svelte:244,249` — command error replies mention `/` and `#` SIDA command syntax; acceptable shell copy but tied to the command model.
- `src/lib/sida/shell/ProductNavigation.svelte:66-79` — sign-out stub resets prototype state and hardcodes `goto('/landing')` (no real auth integration).
- `src/lib/sida/shell/ProductNavigation.svelte:165` — filters the nav group named `Overview`, assuming a product nav convention.
- `src/lib/sida/shell/ProductNavigation.svelte:188,197` — treats `home` as the command/chat home view.
- `src/lib/sida/shell/ProductNavigation.svelte:279-283` — sign-out dialog copy promises return to "the public landing" and local prototype session clearing.
- `src/lib/sida/shell/ProfilePage.svelte:90-99` — sign-out stub hardcodes `goto('/landing')` and clears prototype/local settings.
- `src/lib/sida/shell/ProfilePage.svelte:106,118,228,281` — profile copy names YOUreka identity and cross-product preferences directly.
- `src/lib/sida/shell/ProfilePage.svelte:126-128` — banner image upload assumes a member banner field in the profile model.
- `src/lib/sida/shell/ProfilePage.svelte:179-213` — identity fields (name, phone, email) are hardcoded profile rows.
- `src/lib/sida/shell/Header.svelte:77` — profile action hardcodes the `profile` view id.
- `src/lib/sida/shell/Header.svelte:51-56` — header layout assumes product logo/name/brand plus chat-title replacement.
- `src/lib/sida/shell/Shell.svelte:17-20` — Shell fails loudly unless at least one product is registered (intentional host contract, product-coupled).
- `src/lib/sida/shell/Shell.svelte:42,83-91,94-119` — desktop/mobile layout hardcodes the InfoNET panel and edge-tab composition.
- `src/lib/sida/shell/ProductSwitcher.svelte:28-29` — hides switcher based on `externalUrl`/internal product count, assuming the multi-product demo model.
- `src/lib/sida/shell/ProductSwitcher.svelte:53-55,145` — external products use full navigation and `sida-product-<id>` scope classes.
- `src/lib/sida/shell/InfoNetEdgeTab.svelte:20-21` — localStorage keys `sida:infonet-tab-y` / `sida:infonet-tab-side` are InfoNET-specific.
- `src/lib/sida/shell/InfoNetEdgeTab.svelte:266,293` — visible label/aria names "InfoNET".
- `src/lib/sida/shell/InfoNETPanel.svelte:26-36` — hardcoded InfoNET heading and All/News/Notices/Alerts channel tabs.
- `src/lib/sida/shell/InfoNETPanel.svelte:44-45` — collapse control copy names InfoNET.
- `src/lib/sida/shell/InfonetPage.svelte:77-96` — hardcoded InfoNET channel/tab labels and "More in …" layout.
- `src/lib/sida/shell/InfonetPage.svelte:104,157` — back label and page heading hardcode "InfoNET".
- `src/lib/sida/shell/conversation.ts:14,35-36` — assistant role/store is literally named `'youreka'` / `pushYoureka`.
- `src/lib/sida/shell/chats.ts:71,91-97` — chats are scoped to a `project` product id and cleared on switch, matching the one-product-at-a-time model.
- `src/lib/sida/shell/ChatMenu.svelte:24,36,51,60` — chat files/menu affordances are product-scoped chat copy.
- `src/lib/sida/shell/ChatFilesDialog.svelte:32-44,171-181` — image/doc split and "Files in chat" dialog are specific to chat attachment features.
- `src/lib/sida/shell/ChatTitleBar.svelte:38-45` — rename chat title bar is part of the chat surface.
- `src/lib/sida/shell/ModuleView.svelte:1-44` — fallback empty module view assumes product nav views map to generic module screens.

## Hardcoded product assumptions — landing/

- `src/lib/sida/landing/AuthRedirectModal.svelte:16` — hardcodes the demo FAQ route `/landing/${content.product}/faq`.
- `src/lib/sida/landing/AuthRedirectModal.svelte:32` — intercepts only `a[href^="/?launch="]` YOUreka Auth launch convention.
- `src/lib/sida/landing/AuthRedirectModal.svelte:43-54` — auth handoff stub calls `goto(pendingHref || '/')`, no real integration.
- `src/lib/sida/landing/AuthRedirectModal.svelte:60-74` — dialog copy and CTA name "YOUreka Auth" and "YOUreka account".
- `src/lib/sida/landing/LandingNav.svelte:3` — imports SvelteKit `$app/state` `page`.
- `src/lib/sida/landing/LandingNav.svelte:15` — hardcodes `/landing/${content.product}` as home href.
- `src/lib/sida/landing/LandingNav.svelte:41` — active-link state uses exact SvelteKit pathname equality.
- `src/lib/sida/landing/LandingMobileNav.svelte:2` — imports SvelteKit `$app/state` `page`.
- `src/lib/sida/landing/LandingMobileNav.svelte:14` — hardcodes `/landing/${content.product}` as home href.
- `src/lib/sida/landing/LandingMobileNav.svelte:24` — active-link state uses exact SvelteKit pathname equality.
- `src/lib/sida/landing/PublicFooter.svelte:19` — hardcoded `© 2026 YOUreka` copyright.
- `src/lib/sida/landing/SupportFab.svelte:88-89` — support panel copy promises support via "YOUreka products" with no support destination wired.
- `src/lib/sida/landing/SupportFab.svelte:10` — fallback product name is the generic "the product".
- `src/lib/sida/landing/content/shared.ts:8-12` — YOUreka Auth FAQ heading/body hardcodes the brand and auth flow.
- `src/lib/sida/landing/content/types.ts:39-41` — hero image resolver comment points at demo `/src/routes/landing/`.
- `src/lib/sida/landing/content/types.ts:100-112` — `LandingContent` shape assumes product slug/accentClass and landing nav/sign-in/get-started slots.
- `src/lib/sida/landing/content/types.ts:126` — per-product TrustStrip metric assumptions.
- `src/lib/sida/landing/LandingShell.svelte:7,26` — always mounts `AuthRedirectModal`, making the YOUreka auth gate part of every landing shell.
- `src/lib/sida/landing/PublicPage.svelte:34` — tab id prefix assumes `landing-${page.id}` route/page-id convention.
