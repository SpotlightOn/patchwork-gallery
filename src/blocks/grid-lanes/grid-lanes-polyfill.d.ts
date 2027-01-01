declare module 'grid-lanes-polyfill' {
	export type GridLanesInitOptions = {
		force?: boolean;
	};

	export type GridLanesInitResult = {
		supported: boolean;
		instances: Map< Element, unknown >;
	};

	export function supportsGridLanes(): boolean;
	export function init( options?: GridLanesInitOptions ): GridLanesInitResult;

	const GridLanesPolyfill: {
		supportsGridLanes: typeof supportsGridLanes;
		init: typeof init;
	};
	export default GridLanesPolyfill;
}
