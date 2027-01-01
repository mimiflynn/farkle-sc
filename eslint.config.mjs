// ESLint flat config for the whole workspace (ESLint 9).
// Carries over the rules from the old .eslintrc.json files.
import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        ignores: [
            '**/node_modules/**',
            '**/dist/**',
            '**/build/**',
            '**/coverage/**',
            'apps/angular/.angular/**',
        ],
    },

    js.configs.recommended,
    tseslint.configs.recommended,

    // Shared rules for all TypeScript and JavaScript sources.
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        plugins: { import: importPlugin },
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: { ...globals.browser, ...globals.es2021 },
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        settings: {
            'import/resolver': {
                node: { extensions: ['.js', '.jsx', '.ts', '.tsx'], paths: ['**/src'] },
            },
        },
        rules: {
            '@typescript-eslint/no-redeclare': 'off',
            'no-restricted-globals': 'off',
            '@typescript-eslint/no-unused-vars': ['warn', { ignoreRestSiblings: true }],
            '@typescript-eslint/no-explicit-any': 'off',
            quotes: ['error', 'single', { avoidEscape: true }],
            'object-shorthand': ['warn', 'always'],
            'sort-imports': ['error', { ignoreCase: false, ignoreDeclarationSort: true }],
            'import/order': [
                'warn',
                {
                    groups: ['external', 'builtin', 'internal', 'sibling', 'parent', 'index'],
                    alphabetize: { order: 'asc', caseInsensitive: true },
                },
            ],
            'import/no-duplicates': 'warn',
        },
    },

    // Test files in both apps (Vitest in React, Jasmine in Angular).
    {
        files: ['**/*.test.{ts,tsx}', '**/*.spec.ts', '**/setupTests.ts'],
        languageOptions: {
            globals: { ...globals.jasmine, ...globals.vitest },
        },
    },

    // React app.
    {
        files: ['apps/react/**/*.{js,jsx,ts,tsx}'],
        ...react.configs.flat.recommended,
        plugins: { react, 'react-hooks': reactHooks },
        settings: { react: { version: 'detect' } },
        rules: {
            ...react.configs.flat.recommended.rules,
            'jsx-quotes': ['error', 'prefer-double'],
            'react/display-name': 'warn',
            'react/jsx-no-useless-fragment': ['warn', { allowExpressions: true }],
            'react/prop-types': 'warn',
            'react/jsx-uses-react': 'off',
            'react/react-in-jsx-scope': 'off',
            'react/self-closing-comp': 'warn',
            'react/jsx-curly-brace-presence': [
                'warn',
                { props: 'never', children: 'ignore', propElementValues: 'always' },
            ],
            'react-hooks/rules-of-hooks': 'warn',
            'react-hooks/exhaustive-deps': 'warn',
        },
    },

    // Keep Prettier last so it turns off conflicting formatting rules.
    prettierRecommended
);
