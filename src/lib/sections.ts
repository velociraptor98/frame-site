// The browser's four sections, each with a symbol, a tint and paper for its start page.
// The colours themselves are in app.css, from the app's `Frame/UI/Style.swift`.

export type SymbolName =
	| 'house'
	| 'briefcase'
	| 'book'
	| 'leaf'
	| 'bookmark'
	| 'shield'
	| 'lock'
	| 'sparkle'
	| 'gauge'
	| 'download'
	| 'globe'
	| 'search'
	| 'split'
	| 'clock'
	| 'back'
	| 'forward'
	| 'reload'
	| 'plus'
	| 'arrow';

export interface Section {
	name: string;
	symbol: SymbolName;
	stroke: string;
}

export const sections: Section[] = [
	{ name: 'Personal', symbol: 'house', stroke: '/strokes/personal.webp' },
	{ name: 'Work', symbol: 'briefcase', stroke: '/strokes/work.webp' },
	{ name: 'Reading', symbol: 'book', stroke: '/strokes/reading.webp' },
	{ name: 'Side project', symbol: 'leaf', stroke: '/strokes/side-project.webp' }
];

/** The parts of the page, which the rail shows as tabs. */
export interface Part {
	id: string;
	title: string;
	symbol: SymbolName | 'icon';
}

export const parts: Part[] = [
	{ id: 'top', title: 'Start page', symbol: 'icon' },
	{ id: 'browsing', title: 'Browsing', symbol: 'sparkle' },
	{ id: 'privacy', title: 'Privacy and security', symbol: 'shield' },
	{ id: 'alpha', title: 'Get the alpha', symbol: 'download' }
];
