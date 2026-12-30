import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';

import Accordion from '$lib/sida/components/Accordion.svelte';
import Avatar from '$lib/sida/components/Avatar.svelte';
import AvatarGroup from '$lib/sida/components/AvatarGroup.svelte';
import BackNavigation from '$lib/sida/components/BackNavigation.svelte';
import Breadcrumb from '$lib/sida/components/Breadcrumb.svelte';
import Button from '$lib/sida/components/Button.svelte';
import Card from '$lib/sida/components/Card.svelte';
import Carousel from '$lib/sida/components/Carousel.svelte';
import CelebrationBurst from '$lib/sida/components/CelebrationBurst.svelte';
import Checkbox from '$lib/sida/components/Checkbox.svelte';
import Chip from '$lib/sida/components/Chip.svelte';
import CommandComposer from '$lib/sida/components/CommandComposer.svelte';
import ConfirmDialog from '$lib/sida/components/ConfirmDialog.svelte';
import ContextControl from '$lib/sida/components/ContextControl.svelte';
import Dialog from '$lib/sida/components/Dialog.svelte';
import DisintegrationEffect from '$lib/sida/components/DisintegrationEffect.svelte';
import Drawer from '$lib/sida/components/Drawer.svelte';
import EmptyState from '$lib/sida/components/EmptyState.svelte';
import EntityRow from '$lib/sida/components/EntityRow.svelte';
import FloatingInput from '$lib/sida/components/FloatingInput.svelte';
import HotAction from '$lib/sida/components/HotAction.svelte';
import Hyperlink from '$lib/sida/components/Hyperlink.svelte';
import IconButton from '$lib/sida/components/IconButton.svelte';
import ImageEditor from '$lib/sida/components/ImageEditor.svelte';
import InfoNETCard from '$lib/sida/components/InfoNETCard.svelte';
import InlineError from '$lib/sida/components/InlineError.svelte';
import KeyValue from '$lib/sida/components/KeyValue.svelte';
import List from '$lib/sida/components/List.svelte';
import LoadingState from '$lib/sida/components/LoadingState.svelte';
import Marquee from '$lib/sida/components/Marquee.svelte';
import Menu from '$lib/sida/components/Menu.svelte';
import NavItem from '$lib/sida/components/NavItem.svelte';
import NotFound from '$lib/sida/components/NotFound.svelte';
import PageError from '$lib/sida/components/PageError.svelte';
import Pagination from '$lib/sida/components/Pagination.svelte';
import Pill from '$lib/sida/components/Pill.svelte';
import Progress from '$lib/sida/components/Progress.svelte';
import Radio from '$lib/sida/components/Radio.svelte';
import ReviewSummary from '$lib/sida/components/ReviewSummary.svelte';
import SearchField from '$lib/sida/components/SearchField.svelte';
import SegmentedControl from '$lib/sida/components/SegmentedControl.svelte';
import Select from '$lib/sida/components/Select.svelte';
import Skeleton from '$lib/sida/components/Skeleton.svelte';
import Slider from '$lib/sida/components/Slider.svelte';
import Status from '$lib/sida/components/Status.svelte';
import StepIndicator from '$lib/sida/components/StepIndicator.svelte';
import Table from '$lib/sida/components/Table.svelte';
import Tabs from '$lib/sida/components/Tabs.svelte';
import TextArea from '$lib/sida/components/TextArea.svelte';
import Timer from '$lib/sida/components/Timer.svelte';
import Toast from '$lib/sida/components/Toast.svelte';
import Toggle from '$lib/sida/components/Toggle.svelte';
import Tooltip from '$lib/sida/components/Tooltip.svelte';
import YrkaWorking from '$lib/sida/components/YrkaWorking.svelte';

const text = (value = 'content') =>
	createRawSnippet(() => ({ render: () => `<span>${value}</span>` }));

const smokeCases: Array<[string, any, Record<string, unknown> | undefined]> = [
	['Accordion', Accordion, { items: [{ heading: 'One', body: ['Body'] }] }],
	['Avatar', Avatar, { profile: { name: 'Ada Lovelace' } }],
	['AvatarGroup', AvatarGroup, { members: [{ name: 'Ada' }, { name: 'Alan' }, { name: 'Grace' }, { name: 'Linus' }, { name: 'Mae' }] }],
	['BackNavigation', BackNavigation, { parent: 'Home', onclick: () => {} }],
	['Breadcrumb', Breadcrumb, { trail: [{ label: 'Home' }, { label: 'Here', current: true }] }],
	['Button', Button, undefined],
	['Card', Card, undefined],
	['Carousel', Carousel, { slides: [{ id: 'a' }, { id: 'b' }], children: text('slide') }],
	['CelebrationBurst', CelebrationBurst, undefined],
	['Checkbox', Checkbox, undefined],
	['Chip', Chip, { label: 'Design' }],
	['CommandComposer', CommandComposer, undefined],
	['ConfirmDialog', ConfirmDialog, undefined],
	['ContextControl', ContextControl, { label: 'Context' }],
	['Dialog', Dialog, { open: true, title: 'Dialog', children: text('body') }],
	['DisintegrationEffect', DisintegrationEffect, { children: text('item') }],
	['Drawer', Drawer, { open: true, title: 'Drawer', children: text('body') }],
	['EmptyState', EmptyState, undefined],
	['EntityRow', EntityRow, { name: 'Ada Lovelace' }],
	['FloatingInput', FloatingInput, { label: 'Email' }],
	['HotAction', HotAction, { label: 'Run' }],
	['Hyperlink', Hyperlink, { href: '/x', children: text('Link') }],
	['IconButton', IconButton, { label: 'Close', children: text('X') }],
	['ImageEditor', ImageEditor, { source: 'data:image/svg+xml,mock', onconfirm: () => {} }],
	['InfoNETCard', InfoNETCard, { kind: 'news', headline: 'Update', timestamp: '2h ago' }],
	['InlineError', InlineError, undefined],
	['KeyValue', KeyValue, { rows: [{ label: 'Name', value: 'Ada' }] }],
	['List', List, { items: [{ id: 'a', name: 'Alpha' }], getItemId: (item: any) => item.id }],
	['LoadingState', LoadingState, undefined],
	['Marquee', Marquee, { items: ['One', 'Two'] }],
	['Menu', Menu, { items: [{ id: 'edit', label: 'Edit' }] }],
	['NavItem', NavItem, { label: 'Home' }],
	['NotFound', NotFound, undefined],
	['PageError', PageError, undefined],
	['Pagination', Pagination, undefined],
	['Pill', Pill, undefined],
	['Progress', Progress, undefined],
	['Radio', Radio, { label: 'Plan', options: [{ value: 'a', label: 'A' }] }],
	['ReviewSummary', ReviewSummary, { fields: [{ label: 'Name', value: 'Ada' }] }],
	['SearchField', SearchField, undefined],
	['SegmentedControl', SegmentedControl, { options: [{ id: 'a', label: 'A' }], value: 'a' }],
	['Select', Select, { label: 'Country', options: [{ value: 'ng', label: 'Nigeria' }] }],
	['Skeleton', Skeleton, undefined],
	['Slider', Slider, undefined],
	['Status', Status, { status: 'success', label: 'Ready' }],
	['StepIndicator', StepIndicator, { steps: [{ label: 'One' }, { label: 'Two' }], current: 1 }],
	['Table', Table, { columns: [{ id: 'name', label: 'Name' }], getRowId: (row: any) => row.name, rows: [{ name: 'Ada' }] }],
	['Tabs', Tabs, { items: [{ id: 'a', label: 'A' }], value: 'a' }],
	['TextArea', TextArea, { label: 'Notes' }],
	['Timer', Timer, undefined],
	['Toast', Toast, undefined],
	['Toggle', Toggle, undefined],
	['Tooltip', Tooltip, { content: 'Hint', children: text('Hover') }],
	['YrkaWorking', YrkaWorking, undefined]
];

describe('catalog default render smoke', () => {
	for (const [name, Component, props] of smokeCases) {
		it(`${name} renders with default/minimal props`, () => {
			expect(() => render(Component, props ? { props } : {})).not.toThrow();
		});
	}
});
