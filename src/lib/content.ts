// What the site says. Keep it to what Frame actually does (see the app's README).
import type { SymbolName } from './sections';

/** The newest alpha: its GitHub release tag, whose page has the disk image. */
const tag = '0.0.1a';

export const latest = {
	version: tag,
	size: '8 MB',
	page: `https://github.com/velociraptor98/Frame-Browser/releases/tag/${tag}`
};

export const requirement = 'macOS 15.4 or later';

export interface Feature {
	symbol: SymbolName;
	title: string;
	text: string;
	keys?: string[][];
}

export const browsing: Feature[] = [
	{
		symbol: 'house',
		title: 'Four sections',
		text: 'Personal, Work, Reading and Side project. Each keeps its own tabs, bookmarks and start page.',
		keys: [['⌘', '1'], ['⌘', '4']]
	},
	{
		symbol: 'arrow',
		title: 'A toolbar that waits',
		text: 'Move to the top edge and it slides down. The page stays put.',
		keys: [['⌘', 'L']]
	},
	{
		symbol: 'split',
		title: 'Split view',
		text: 'Drag a tab onto the page to see two sites side by side.'
	}
];

export const privacy: Feature[] = [
	{
		symbol: 'shield',
		title: 'No ads, no trackers',
		text: 'EasyList and EasyPrivacy are built in. If a site breaks, turn blocking off just there.'
	},
	{
		symbol: 'lock',
		title: 'HTTPS only',
		text: 'Every page, no exceptions.'
	},
	{
		symbol: 'leaf',
		title: 'Clean links',
		text: 'Tracking tags like utm_ and fbclid are stripped before the page loads.'
	}
];

export const notYet = ['Camera, microphone and location', 'Setting Frame as your default browser'];

export const openingSteps = [
	'Drag Frame into Applications.',
	'Open it. When macOS says it can’t check the app, click Done.',
	'Go to System Settings → Privacy & Security and click Open Anyway.'
];
