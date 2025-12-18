// @ts-check

import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default tseslint.config(
    {
        ignores: [
            'dist/**',
            'node_modules/**',
            'coverage/**',
            '*.config.*',
        ],
    },

    // Для TypeScript файлов (с проверкой типов)
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            eslint.configs.recommended,
            ...tseslint.configs.strictTypeChecked,
        ],
        languageOptions: {
            globals: {
                ...globals.browser,
            },
            parserOptions: {
                projectService: {
                    allowDefaultProject: ['.eslintrc.*', 'eslint.config.*', '*.config.*'],
                },
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            'semi': ['error', 'always'],
            'no-console': 'warn',
            '@typescript-eslint/no-unused-vars': 'error',
        },
    },

    // Для JavaScript файлов (без проверки типов)
    {
        files: ['**/*.{js,mjs,cjs,jsx}'],
        extends: [eslint.configs.recommended],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
    }
);