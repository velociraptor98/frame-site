/** What the whole page shares. */
export const site = $state({
	/** The section the page is dressed in, 0 to 3. */
	section: 0,
	/** The part of the page in view, by id. */
	part: 'top'
});

export function selectSection(index: number) {
	site.section = ((index % 4) + 4) % 4;
}
