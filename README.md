# Hedamo Frontend UI

This repository contains my implementation for the Hedamo frontend UI assignment.

## ⭐ Features

- Product List Interface with:
  - Search functionality
  - Clear, institutional product cards
  - Status badges (Draft/Submitted/Published)
- Product Detail View:
  - Disclosure summary
  - Version history
  - Clear disclaimer emphasizing producer-declared content
- Subtle micro-interactions (hover, focus, transitions)
- Responsive, calm, professional design

## 🚀 Tech Stack

- React + TypeScript
- Vite
- Strict TS config
- No CSS framework (inline styles for clarity)
- No authority language

## 🧠 Philosophy

This interface emphasizes **disclosure over verification**:  
All language and UI elements reinforce that the information is provided by producers and is not certified or verified by Hedamo.

## 📦 Setup

1. Clone the repo
    ```bash
    git clone https://github.com/Mukesh-Kalva/hedamo-frontend.git
    ```
2. Install dependencies
    ```bash
    npm install
    ```
3. Run development server
    ```bash
    npm run dev
    ```
4. Open http://localhost:5173 in your browser

## 📁 Structure

- `src/App.tsx` — Main list + detail logic
- `src/data/products.ts` — Mock product data
- `src/components/StatusBadge.tsx` — Status badge component
- `src/components/ProductDetail.tsx` — Product detail UI

## 📌 Notes

- UI designed to be calm, clear, and professional
- All interaction timing ~150–200ms for subtle responsiveness
- Ready for evaluation







# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
