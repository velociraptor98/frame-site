// How things move, from the app's `Frame/UI/Motion.swift`: the same curve for easing, and springs
// given as the app gives them, by response and how far they pass their target.
// With Reduce Motion on, nothing moves.

export type Easing = (t: number) => number;

export interface Curve {
	/** In milliseconds. */
	duration: number;
	easing: Easing;
	/** For a CSS `transition` or `animation`. */
	css: string;
}

export function reducedMotion(): boolean {
	return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** `cubic-bezier(0.25, 0.8, 0.25, 1)`, the app's ease. */
export const easeCSS = 'cubic-bezier(0.25, 0.8, 0.25, 1)';

export function ease(seconds: number): Curve {
	return { duration: reducedMotion() ? 0 : seconds * 1000, easing: bezier(0.25, 0.8, 0.25, 1), css: easeCSS };
}

/** Solves overshoot = exp(-πζ / √(1 - ζ²)) for ζ, as the app does. */
export function damping(overshoot: number): number {
	if (overshoot <= 0) return 1;
	const log = Math.log(Math.min(overshoot, 0.99));
	return -log / Math.sqrt(Math.PI * Math.PI + log * log);
}

/**
 * SwiftUI's `.spring(response:dampingFraction:)`, which starts at rest.
 * - Parameter overshoot: how far past the target, as a part of the whole way.
 */
export function spring(response: number, overshoot: number): Curve {
	const zeta = damping(overshoot);
	const omega = (2 * Math.PI) / response;
	// Until it stays within a thousandth of the way.
	const settle = zeta < 1 ? -Math.log(0.001) / (zeta * omega) : 9.23 / omega;
	const at = (seconds: number) => {
		if (zeta >= 1) return 1 - Math.exp(-omega * seconds) * (1 + omega * seconds);
		const root = Math.sqrt(1 - zeta * zeta);
		const damped = omega * root;
		return 1 - Math.exp(-zeta * omega * seconds) * (Math.cos(damped * seconds) + (zeta / root) * Math.sin(damped * seconds));
	};
	const easing: Easing = (t) => (t >= 1 ? 1 : at(t * settle));
	const points = Array.from({ length: 41 }, (_, i) => +easing(i / 40).toFixed(4));
	return { duration: reducedMotion() ? 0 : settle * 1000, easing, css: `linear(${points.join(', ')})` };
}

// The app's own.
export const motion = {
	toolbarSlide: 70,
	toolbarIn: () => spring(0.4, 4 / 70),
	toolbarOut: () => ease(0.25),
	previewIn: () => spring(0.35, 0.03 / 0.12),
	previewOut: () => ease(0.15),
	/** The highlight passes its target by the same 3 points however far it goes. */
	highlight: (distance: number) => spring(0.3, Math.min(0.3, 3 / Math.max(1, Math.abs(distance)))),
	hover: () => ease(0.08),
	stroke: () => ease(0.5),
	rise: () => spring(0.35, 2 / 12),
	confirm: () => spring(0.35, 0.18 / 0.6)
};

/** A cubic Bézier from (0, 0) to (1, 1), solved for x by Newton's method. */
function bezier(x1: number, y1: number, x2: number, y2: number): Easing {
	const curve = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
	const slope = (a: number, b: number, t: number) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * t * (1 - t) + 3 * (1 - b) * t * t;
	return (x) => {
		if (x <= 0 || x >= 1) return Math.min(1, Math.max(0, x));
		let t = x;
		for (let i = 0; i < 8; i++) {
			const d = slope(x1, x2, t);
			if (Math.abs(d) < 1e-6) break;
			t -= (curve(x1, x2, t) - x) / d;
		}
		return curve(y1, y2, t);
	};
}
