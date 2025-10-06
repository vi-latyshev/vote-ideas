/**
 * @type {import('eslint').Linter.Config}
 */
module.exports = {
    extends: '@v.latyshev/eslint-config/react',
    parserOptions: {
        tsconfigRootDir: __dirname,
        project: './tsconfig.eslint.json',
    },
    ignorePatterns: [
        'node_modules/**',
        'build/**',
        '*.js',
    ],
    rules: {
    // Переопределения для React проекта
        'react/prop-types': 'off', // Отключаем для TypeScript проектов
        'no-restricted-syntax': 'off', // Разрешаем if statements без блоков в React
        'func-style': 'off', // Разрешаем function declarations в React
        'react/button-has-type': 'off', // Разрешаем кнопки без типа в простых случаях
        '@typescript-eslint/no-explicit-any': 'off', // Разрешаем any в React компонентах
        '@typescript-eslint/explicit-module-boundary-types': 'off', // Разрешаем компоненты без явных возвращаемых типов
    },
    env: {
        browser: true,
        es6: true,
    },
    settings: {
        react: {
            version: 'detect',
        },
    },
};
