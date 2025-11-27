import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import checker from 'vite-plugin-checker';
import dts from 'vite-plugin-dts';

export default defineConfig({
    plugins: [
        checker({ typescript: { tsconfigPath: 'tsconfig.json' } }),
        react(),
        dts({ insertTypesEntry: true, tsconfigPath: 'tsconfig.json' })
    ]
});
