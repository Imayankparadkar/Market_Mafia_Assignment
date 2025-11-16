mini-compete-frontend-clean-v4


This package is a clean Next.js 16 + Tailwind v4 frontend that proxies /api to http://localhost:3000 during dev.

How to use:
1. Copy this folder to your monorepo at apps/frontend (replace existing).
2. cd apps/frontend
3. npm install
4. npm run dev
5. Make sure backend is running at http://localhost:3000

Notes:
- We use @tailwindcss/postcss plugin and import 'tailwindcss' in globals.css (Tailwind v4 approach).
- If you still see PostCSS/Tailwind plugin errors, delete node_modules and .next, then reinstall dependencies.
