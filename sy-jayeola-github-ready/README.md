# S.Y. Jayeola Reinforcement Ventures

React + Vite + TypeScript + Tailwind CSS website.

## Run locally
```bash
npm install
npm run dev
```

## Deploy on Vercel
1. Upload this folder to a GitHub repository.
2. In Vercel: Add New Project -> import the repository.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. No environment variables needed.

Note: reviews and quote requests are stored in the visitor browser (localStorage) because this is a static site; quote requests are sent to the business via WhatsApp. To collect reviews centrally later, connect a backend/database (e.g. Supabase/Firebase).
