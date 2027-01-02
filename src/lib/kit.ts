// YOUreka SIDA — SvelteKit/product-scoped public package API.
// Import these from 'sida-design-system/kit'. The package root stays
// Svelte + Tailwind only and has no SvelteKit runtime coupling.

// ── Shell surfaces (composable product shell) ─────────────────────────────
export { default as Shell } from './sida/shell/Shell.svelte';
export { default as CommandCentre } from './sida/shell/CommandCentre.svelte';
export { default as Header } from './sida/shell/Header.svelte';
export { default as ProductNavigation } from './sida/shell/ProductNavigation.svelte';
export { default as InfonetPage } from './sida/shell/InfonetPage.svelte';
export { default as ProfilePage } from './sida/shell/ProfilePage.svelte';
export { default as ModuleView } from './sida/shell/ModuleView.svelte';
export { default as AppShell } from './sida/shell/AppShell.svelte';
export { default as AppHeader } from './sida/shell/AppHeader.svelte';
export { default as SideNav } from './sida/shell/SideNav.svelte';
export { default as PageHeader } from './sida/shell/PageHeader.svelte';
export type { SideNavItem } from './sida/shell/sideNav';
export type { AppShellUser, ProfileSlot } from './sida/shell/appShellContext';

// ── Workflows ─────────────────────────────────────────────────────────────
export { default as MakePayment } from './sida/workflows/MakePayment.svelte';
export { default as BookAppointment } from './sida/workflows/BookAppointment.svelte';

// ── Landing ───────────────────────────────────────────────────────────────
export { default as LandingShell } from './sida/landing/LandingShell.svelte';
export { default as LandingHero } from './sida/landing/LandingHero.svelte';
export { default as MediaCopy } from './sida/landing/MediaCopy.svelte';
export { default as LandingFeatureSplit } from './sida/landing/LandingFeatureSplit.svelte';
export { default as LandingNav } from './sida/landing/LandingNav.svelte';
export { default as LandingMobileNav } from './sida/landing/LandingMobileNav.svelte';
export { default as PublicFooter } from './sida/landing/PublicFooter.svelte';
export { default as PublicPage } from './sida/landing/PublicPage.svelte';
export { default as PublicWorkspace } from './sida/landing/PublicWorkspace.svelte';
export { default as TrustStrip } from './sida/landing/TrustStrip.svelte';
export { default as SupportFab } from './sida/landing/SupportFab.svelte';
export { default as AuthRedirectModal } from './sida/landing/AuthRedirectModal.svelte';
export { default as HeroCarousel } from './sida/landing/HeroCarousel.svelte';
export { default as HeroCopyRegion } from './sida/landing/HeroCopyRegion.svelte';
export { default as HeroMedia } from './sida/landing/HeroMedia.svelte';

// ── Foundation utilities & stores ─────────────────────────────────────────
export { formatNaira, relativeTime, formatDeadline, isDeadlineExpired } from './sida/config/format';
export type { DeadlineCue } from './sida/config/format';
export { sidaSettings, sidaMember, sidaScopes, resetMember, resetSettings } from './sida/foundation/stores';
export type { SidaSettings, SidaMember, ThemeId, FontSizeId } from './sida/foundation/stores';
export { applyProductAccent } from './sida/foundation/productAccent';

// ── Configuration API ─────────────────────────────────────────────────────
// NOTE: the package ships zero product-specific data — the `products`
// registry starts empty and is populated via defineProduct/registerProduct.
// This repo's demo registers its reference products in `demo/registry.ts`.
export { getProduct, products, productsVersion } from './sida/config';
export type {
	ProductId,
	ProductConfig,
	ProductAccentTokens,
	NavGroup,
	NavItem as ProductNavItem,
	HotAction as ProductHotAction,
	InfoNetItem,
	InfoNetKind,
	ProfileField,
	IconComponent
} from './sida/config/types';
export { summarizeInfoNet } from './sida/config/types';

// ── Landing content (types + lookup only; the four built-in product
// contents are this repo's internal reference data, not public API) ─────────
export type {
	CtaVariant,
	LucideIcon,
	LandingCTA,
	ContentSection,
	TabbedSection,
	NavDestination,
	HeroImage,
	MobileMediaPosition,
	HeroSlide,
	HeroSlideMedia,
	HeroVideo,
	HeroIframe,
	HeroMedia as HeroMediaData,
	TrustItem,
	FooterColumn,
	LandingContent
} from './sida/landing/content/types';
export { getLandingContent, registerLandingContent } from './sida/landing/content';

// ── Page rendering (renderer + registry mechanism; page definitions are
// host-owned — this repo's demo registers its reference pages in
// `demo/registry.ts`) ─────────────────────────────────────────────────────
export { default as PageRenderer } from './sida/pages/PageRenderer.svelte';
export { getPageDef, registerPage } from './sida/config/pageRegistry';
export type { PageDef } from './sida/config/pageRegistry';

// ── Icon registry ───────────────────────────────────────────────────────────
export { iconRegistry, iconFor } from './sida/config/icons';

// ── Shell state (singletons: one product per deployment, so shared
// library-owned state is correct — no per-app factory) ───────────────────
export {
	appState,
	activeProduct,
	activeProductId,
	openWorkflow,
	closeWorkflow,
	goToView,
	switchProduct,
	goToInfoNet,
	goToInfoNetDetail,
	backFromInfoNetDetail,
	backFromInfoNet,
	markInfoNetRead,
	isInfoNetItemRead,
	isNavBadgeVisible
} from './sida/shell/appstate';
export type {
	AppState,
	ActiveView,
	WorkflowId,
	InfoNetChannel
} from './sida/shell/appstate';
export { resolve, suggestions, sectionToken } from './sida/shell/intents';

// ── InfoNET content layer (store, body renderer, parser) ───────────────────
export {
	infonetEntries,
	newEntryId,
	addEntry,
	updateEntry,
	removeEntry,
	customerEntries,
	isCustomerKind,
	INFO_NET_EDITOR_KINDS,
	INFONET_STORAGE_VERSION
} from './sida/infonet/infonetStore';
export type { InfoNetEntry, InfoNetEditorKind, CustomerInfoNetEntry } from './sida/infonet/infonetStore';
export { default as InfoNetBody } from './sida/infonet/InfoNetBody.svelte';
export { parseInfoNetBody, ACTION_IDS } from './sida/infonet/parseInfoNetBody';
export type {
	ActionId,
	CalloutTone,
	ActionVariant,
	InfoNetSegment
} from './sida/infonet/parseInfoNetBody';
export { default as InfoNetEditor } from './sida/infonet/InfoNetEditor.svelte';
export { default as InfoNetAdminList } from './sida/infonet/InfoNetAdminList.svelte';

// ── Product registration ────────────────────────────────────────────────────
export { validateProduct, defineProduct, registerProduct, applyProductTheme } from './sida/config/register';
export type { DraftProductConfig, ProductIdentity } from './sida/config/register';
export { registerIntents, registerGlobalCommands } from './sida/shell/intents';
export type {
	CommandDef,
	ProductIntents,
	IntentResult,
	QuickMenuAction,
	QuickMenu,
	Suggestion
} from './sida/shell/intents';
