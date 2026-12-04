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
		text: 'Personal, Work, Reading and Side project. Each keeps its own tabs and start page.',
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
	},
	{
		symbol: 'search',
		title: 'Search or go',
		text: 'Type an address or a search. Pages you’ve been to show up as you type.'
	},
	{
		symbol: 'bookmark',
		title: 'Saved tabs',
		text: 'Bookmarks, kept with each section on its start page.',
		keys: [['⌘', 'D']]
	},
	{
		symbol: 'clock',
		title: 'Back where you were',
		text: 'Quit and come back to the same windows and tabs. History stays searchable for a year.',
		keys: [['⌘', 'Y']]
	}
];

export const alsoBrowsing: Feature[] = [
	{ symbol: 'search', title: 'Find in page', text: 'with every match counted', keys: [['⌘', 'F']] },
	{ symbol: 'download', title: 'Downloads', text: 'one click away in the rail', keys: [['⌥', '⌘', 'L']] },
	{ symbol: 'sparkle', title: 'Web Inspector', text: 'right-click any page' },
	{ symbol: 'globe', title: 'WebKit', text: 'the same engine as Safari' }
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
	},
	{
		symbol: 'download',
		title: 'Downloads you asked for',
		text: 'A page has to ask before it saves a file.'
	},
	{
		symbol: 'clock',
		title: 'Clear what you like',
		text: 'The last hour, the last day, or just one site.'
	},
	{
		symbol: 'arrow',
		title: 'No surprises',
		text: 'Pop-ups only when you click. Links that open other apps ask first.'
	}
];

export const notYet = ['Camera, microphone and location', 'Setting Frame as your default browser'];

export const openingSteps = [
	'Drag Frame into Applications.',
	'Open it. When macOS says it can’t check the app, click Done.',
	'Go to System Settings → Privacy & Security and click Open Anyway.'
];
