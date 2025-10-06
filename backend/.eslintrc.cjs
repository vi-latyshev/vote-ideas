/**
 * @type {import('eslint').Linter.Config}
 */
module.exports = {
    extends: '@v.latyshev/eslint-config',
    parserOptions: {
        tsconfigRootDir: __dirname,
        project: './tsconfig.eslint.json',
    },
    ignorePatterns: [
        'build/**',
        'node_modules/**',
        '*.js',
    ],
    rules: {
        'no-console': 'warn', // @todo add pino
    },
    overrides: [
        {
            files: ['src/infrastructure/migrations/*.ts'],
            rules: {
                'class-methods-use-this': 'off',
                'padded-blocks': 'off',
                '@typescript-eslint/consistent-type-imports': 'off',
                '@typescript-eslint/quotes': 'off',
                '@typescript-eslint/semi': 'off',
                '@typescript-eslint/explicit-member-accessibility': 'off',
            },
        },
    ],
    env: {
        node: true,
        es6: true,
    },
};
