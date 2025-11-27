import { defineConfig } from 'vitest/config';
import swc from 'unplugin-swc';

export default defineConfig({
    plugins: [
        // Vite uses ES Build, which does not support emitDecoratorMetadata. So we have to use SWC
        //  instead.
        swc.vite({
            jsc: {
                transform: {
                    decoratorMetadata: true
                }
            }
        })
    ],
    test: {
        reporters: ['verbose'],
        include: ['test/**/*.e2e-spec.ts'],
        setupFiles: ['src/polyfills.ts'],
        restoreMocks: true,
        hookTimeout: 60_000, // 20 seconds
        poolOptions: {
            threads: {
                singleThread: true
            },
            forks: {
                singleFork: true
            }
        }
    }
});
