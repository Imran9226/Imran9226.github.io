# Imran Uddin — IT Professional Portfolio

Personal portfolio website for **Imran Uddin** (IT Support Engineer | IT Infrastructure & Network Support, Dhaka, Bangladesh).

## Tech Stack

- **React + TypeScript + Vite**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Personal Details & Configuration

1. **Contact & Social Profiles:** Update `PROFILE_CONFIG` at the top of `src/data/portfolio.ts` (`email`, `phone`, `linkedinUrl`, `githubUrl`).
2. **Profile Photo:** Place your portrait image in `public/images/` (e.g., `public/images/imran-uddin.jpg`) and set `PROFILE_CONFIG.profileImagePath = 'images/imran-uddin.jpg'` in `src/data/portfolio.ts`.
3. **Resume PDF:** Export your CV as `Imran_Uddin_CV.pdf` and place it at `public/Imran_Uddin_CV.pdf`.
4. **Contact Form Endpoint:** Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to a Formspree, Web3Forms, or custom HTTPS endpoint. Without it, the form validates input and explicitly notes that backend integration is required.

## Deployment

- **GitHub Pages (`Imran9226.github.io`):** Run `npm run build`, copy `dist/index.html` to `dist/404.html` and add an empty `.nojekyll` file in `dist/`, then push `dist/` contents to the `gh-pages` branch. (For subpath project repos, build with `VITE_BASE_PATH=/your-repo-name/`.)
- **Vercel:** Connect repository (`vercel.json` is preconfigured). Build command: `npm run build`, output directory: `dist`.
- **Netlify:** Connect repository (`netlify.toml` is preconfigured). Build command: `npm run build`, publish directory: `dist`.
