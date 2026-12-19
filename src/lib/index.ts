// YOUreka SIDA — public package API.
// Official components, shell surfaces, landing components, foundation
// utilities, and configuration types that consumers import from 'sida-design-system'.
// Internal modules, demo pages, and private state are intentionally NOT exported.

// ── Components ────────────────────────────────────────────────────────────
export { default as Accordion } from './sida/components/Accordion.svelte';
export { default as Avatar } from './sida/components/Avatar.svelte';
export { default as AvatarGroup } from './sida/components/AvatarGroup.svelte';
export { default as BackNavigation } from './sida/components/BackNavigation.svelte';
export { default as Breadcrumb } from './sida/components/Breadcrumb.svelte';
export { default as Button } from './sida/components/Button.svelte';
export { default as Card } from './sida/components/Card.svelte';
export { default as Carousel } from './sida/components/Carousel.svelte';
export { default as CelebrationBurst } from './sida/components/CelebrationBurst.svelte';
export { default as Checkbox } from './sida/components/Checkbox.svelte';
export { default as Chip } from './sida/components/Chip.svelte';
export { default as CommandComposer } from './sida/components/CommandComposer.svelte';
export { default as ConfirmDialog } from './sida/components/ConfirmDialog.svelte';
export { default as ContextControl } from './sida/components/ContextControl.svelte';
export { default as Dialog } from './sida/components/Dialog.svelte';
export { default as DisintegrationEffect } from './sida/components/DisintegrationEffect.svelte';
export { default as Drawer } from './sida/components/Drawer.svelte';
export { default as EmptyState } from './sida/components/EmptyState.svelte';
export { default as EntityRow } from './sida/components/EntityRow.svelte';
export { default as FloatingInput } from './sida/components/FloatingInput.svelte';
export { default as HotAction } from './sida/components/HotAction.svelte';
export { default as Hyperlink } from './sida/components/Hyperlink.svelte';
export { default as IconButton } from './sida/components/IconButton.svelte';
export { default as ImageEditor } from './sida/components/ImageEditor.svelte';
export { default as InfoNETCard } from './sida/components/InfoNETCard.svelte';
export { default as InlineError } from './sida/components/InlineError.svelte';
export { default as KeyValue } from './sida/components/KeyValue.svelte';
export { default as List } from './sida/components/List.svelte';
export { default as LoadingState } from './sida/components/LoadingState.svelte';
export { default as Marquee } from './sida/components/Marquee.svelte';
export { default as Menu } from './sida/components/Menu.svelte';
export { default as NavItem } from './sida/components/NavItem.svelte';
export { default as NotFound } from './sida/components/NotFound.svelte';
export { default as PageError } from './sida/components/PageError.svelte';
export { default as Pagination } from './sida/components/Pagination.svelte';
export { default as Pill } from './sida/components/Pill.svelte';
export { default as Progress } from './sida/components/Progress.svelte';
export { default as Radio } from './sida/components/Radio.svelte';
export { default as ReviewSummary } from './sida/components/ReviewSummary.svelte';
export { default as SearchField } from './sida/components/SearchField.svelte';
export { default as SegmentedControl } from './sida/components/SegmentedControl.svelte';
export { default as Select } from './sida/components/Select.svelte';
export { default as Skeleton } from './sida/components/Skeleton.svelte';
export { default as Slider } from './sida/components/Slider.svelte';
export { default as Status } from './sida/components/Status.svelte';
export { default as StepIndicator } from './sida/components/StepIndicator.svelte';
export { default as Table } from './sida/components/Table.svelte';
export { default as Tabs } from './sida/components/Tabs.svelte';
export { default as TextArea } from './sida/components/TextArea.svelte';
export { default as Timer } from './sida/components/Timer.svelte';
export { default as Toast } from './sida/components/Toast.svelte';
export { default as Toggle } from './sida/components/Toggle.svelte';
export { default as Tooltip } from './sida/components/Tooltip.svelte';
export { default as YrkaWorking } from './sida/components/YrkaWorking.svelte';

// ── Shell surfaces (composable product shell) ─────────────────────────────
export { default as Shell } from './sida/shell/Shell.svelte';
export { default as CommandCentre } from './sida/shell/CommandCentre.svelte';
export { default as Header } from './sida/shell/Header.svelte';
export { default as ProductNavigation } from './sida/shell/ProductNavigation.svelte';
export { default as InfonetPage } from './sida/shell/InfonetPage.svelte';
export { default as ProfilePage } from './sida/shell/ProfilePage.svelte';
export { default as ModuleView } from './sida/shell/ModuleView.svelte';

// ── Workflows ─────────────────────────────────────────────────────────────
export { default as MakePayment } from './sida/workflows/MakePayment.svelte';
export { default as BookAppointment } from './sida/workflows/BookAppointment.svelte';

// ── Landing ───────────────────────────────────────────────────────────────
export { default as LandingShell } from './sida/landing/LandingShell.svelte';
export { default as LandingHero } from './sida/landing/LandingHero.svelte';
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
export { formatNaira, middleTruncate } from './sida/foundation/format';
export { mergeClasses } from './sida/foundation/mergeClasses';
export { toasts } from './sida/foundation/toasts';
export type { Toast as ToastData, ToastTone, ToastVariant } from './sida/foundation/toasts';
export { sidaSettings, sidaMember, sidaScopes, resetMember, resetSettings } from './sida/foundation/stores';
export type { SidaSettings, SidaMember, ThemeId, FontSizeId } from './sida/foundation/stores';
export { SIDA_THEME_INIT_SCRIPT } from './sida/foundation/themeInit';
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

// ── Public prop types ─────────────────────────────────────────────────────
export type { TableColumn, SortDirection } from './sida/components/Table.svelte';
export type { TabItem } from './sida/components/Tabs.svelte';
export type { PillTone, PillSize, PillVariant, PillWeight, PillRadius } from './sida/components/Pill.svelte';
export type { MenuItem } from './sida/components/Menu.svelte';
export type { CarouselSlide } from './sida/components/Carousel.svelte';
export type { AvatarStatus } from './sida/components/Avatar.svelte';
export type { MarqueeSpeed, MarqueeDirection } from './sida/components/Marquee.svelte';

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
	HeroVideo,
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
export { validateProduct, defineProduct, registerProduct } from './sida/config/register';
export type { DraftProductConfig } from './sida/config/register';
export { registerIntents, registerGlobalCommands } from './sida/shell/intents';
export type {
	CommandDef,
	ProductIntents,
	IntentResult,
	QuickMenuAction,
	QuickMenu,
	Suggestion
} from './sida/shell/intents';