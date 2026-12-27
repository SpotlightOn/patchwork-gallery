/**
 * Vitest configuration.
 *
 * wp-scripts runs the consumer's Vitest installation, so the project
 * provides its own config: Jest-style globals (test files use
 * `describe`/`it`/`expect` without imports) and a DOM environment.
 *
 * `passWithNoTests` keeps the CI step green until the first test file exists.
 */
import { defineConfig } from 'vitest/config';

export default defineConfig( {
	test: {
		globals: true,
		environment: 'jsdom',
		passWithNoTests: true,
		coverage: {
			reporter: [ 'text' ],
			thresholds: {
				statements: 100,
				branches: 100,
				functions: 100,
				lines: 100,
			},
		},
	},
} );
