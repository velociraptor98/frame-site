# Frame site

The website for [Frame](../Frame), a small, private web browser for macOS. SvelteKit and TypeScript, built to plain static files.

It's laid out as a Frame window: the tab rail on the left (one tab per part of the page, and the four section dots, which change the page's colours), the page with rounded corners, and the toolbar that floats over it and comes down at the top edge. Colours, sizes, symbols, brush strokes and motion come from the app: `Frame/UI/Style.swift`, `SectionSwitcher.swift` and `Motion.swift`. The springs are SwiftUI's, computed in `src/lib/motion.ts`. Light and dark follow the system, and Reduce Motion stops everything moving.

## Working on it

```sh
npm install
npm run dev       # http://localhost:5173
npm run check     # types and Svelte checks
npm run build     # the site, in build/
```

Words are in `src/lib/content.ts`, taken from the app's README; change them there when the app changes.

## A new alpha

1. In `../Frame`, run `scripts/make-dmg.sh` and attach the disk image to a new GitHub release.
2. Here, update `src/lib/content.ts`: set `tag` to the release's tag (the version shown and the download link both come from it) and `size` to the DMG's size.
3. `npm run build`, then upload `build/` to any static host.
