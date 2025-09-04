import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import tailwindcss from 'eslint-plugin-tailwindcss';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';

export default tseslint.config(
  // 0) 공통 ignore
  {
    ignores: ['dist', 'build', 'coverage', 'node_modules'],
  },

  // 1) JS 권장
  js.configs.recommended,

  // 2) TypeScript 권장 (타입체킹 없이)
  ...tseslint.configs.recommended,

  // 3) React 권장 + jsx-runtime
  react.configs.recommended,
  react.configs['jsx-runtime'],

  // 4) 플러그인/언어 옵션 공통
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: tseslint.parser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        React: 'readonly',
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: '18.2', runtime: 'automatic' },
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.css'],
        },
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      tailwindcss,
      prettier: prettierPlugin,
    },
  },

  // 5) React Hooks 권장
  reactHooks.configs.recommended,

  // 6) Prettier와 충돌하는 규칙을 끄는 Flat 설정
  eslintConfigPrettier,

  // 7) 프로젝트 커스텀 룰
  {
    rules: {
      // 포맷은 Prettier가 담당 + 어기면 에러
      'prettier/prettier': 'error',

      // 세미콜론 강제 (Prettier에서도 semi:true라 이중 안전장치)
      semi: ['error', 'always'],

      // 팀 취향: 화살표 관련 자동 수정 끔
      'arrow-body-style': 'off',
      'prefer-arrow-callback': 'off',

      // React/환경 관련
      'react/react-in-jsx-scope': 'off',
      'react/jsx-no-target-blank': 'off',
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],

      // TS 전용 unused 처리 (JS 기본 no-unused-vars는 끔)
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          varsIgnorePattern: '^_',
          argsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],

      // 동등 연산자 엄격 모드
      eqeqeq: ['error', 'always'],

      // Tailwind
      'tailwindcss/classnames-order': 'warn',
      'tailwindcss/no-custom-classname': 'off',
    },
  }
);
