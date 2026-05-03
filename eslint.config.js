import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-plugin-prettier';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['dist']),
    // Конфигурация для JavaScript файлов
    {
        files: ['**/*.{js,jsx}'],
        extends: [
            js.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
            {
                plugins: {
                    prettier,
                },
                rules: {
                    'prettier/prettier': 'error',
                    'react-hooks/exhaustive-deps': 'warn',
                    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
                    'no-console': 'warn',
                },
            },
        ],
        languageOptions: {
            globals: globals.browser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
    },
    // Конфигурация для TypeScript файлов
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
            {
                plugins: {
                    prettier,
                    '@typescript-eslint': tseslint,
                },
                rules: {
                    'prettier/prettier': 'error',
                    'react-hooks/exhaustive-deps': 'warn',
                    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
                    'no-console': 'warn',
                    '@typescript-eslint/explicit-function-return-type': 'off',
                    '@typescript-eslint/explicit-module-boundary-types': 'off',
                    '@typescript-eslint/no-explicit-any': 'warn',
                    '@typescript-eslint/ban-ts-comment': 'warn',
                },
            },
        ],
        languageOptions: {
            globals: globals.browser,
            parser: tsParser,
            parserOptions: {
                ecmaFeatures: { jsx: true },
                project: './tsconfig.json',
            },
        },
    },
]);
