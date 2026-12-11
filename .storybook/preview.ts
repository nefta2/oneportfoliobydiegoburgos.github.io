import '../src/app/globals.css';
import type { Preview } from '@storybook/nextjs-vite';
const preview: Preview = {
	parameters: {
		// The site is App Router only; components such as `WhiteButton` call
		// `useRouter` from `next/navigation`, which needs the app-router mock.
		nextjs: { appDirectory: true },

		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},

		a11y: {
			// 'todo' - show a11y violations in the test UI only
			// 'error' - fail CI on a11y violations
			// 'off' - skip a11y checks entirely
			test: 'todo',
		},
	},
};

export default preview;
