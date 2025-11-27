import * as path from 'node:path';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';
import dts from 'vite-plugin-dts';

export default defineConfig({
	esbuild: {
		keepNames: true
	},
	build: {
		sourcemap: true,
		minify: 'esbuild',
		lib: {
			entry: path.resolve(__dirname, 'src/index.ts'),
			name: 'Courier Take Home React Package',
			formats: ['es'],
			fileName: 'index'
		},
		cssCodeSplit: true,
		rollupOptions: {
			external: ['react', 'react-dom', '@courier/courier-take-home-lib-web'],
			output: {
				inlineDynamicImports: false,
				globals: {
					react: 'React',
					'react-dom': 'ReactDom'
				}
			}
		}
	},
	plugins: [
		checker({ typescript: { tsconfigPath: 'tsconfig.json' } }),
		react(),
		dts({
			insertTypesEntry: true,
			rollupTypes: true,
			tsconfigPath: 'tsconfig.json'
		})
	]
});
