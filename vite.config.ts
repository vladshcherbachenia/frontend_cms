import { defineConfig } from 'vite';
import Inspect from 'vite-plugin-inspect';
import tailwindcss from '@tailwindcss/vite';
import checker from 'vite-plugin-checker';
import path from 'path';
import {ViteImageOptimizer} from "vite-plugin-image-optimizer";

export default defineConfig({
    plugins: [
        ViteImageOptimizer({
            png: {
                quality: 80,
            },
            jpeg: {
                quality: 80,
            },
            jpg: {
                quality: 80,
            },
        }),
        checker({
            typescript: true,
            eslint: {
                lintCommand: 'eslint src',
                useFlatConfig: true,
            },
        }),
        Inspect(),
        tailwindcss(),
    ],
    build: {
        rollupOptions: {
            input: {
                main: path.resolve(__dirname, 'index.html'),
                about: path.resolve(__dirname, 'about.html'),
                contact: path.resolve(__dirname, 'contact.html'),
            }
        }
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src/assets'),
        }
    },
    envPrefix: "APP_"
});