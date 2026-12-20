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

1. **Contact & Social Placeholders:** Update `CONTACT_DETAILS` in `src/data/portfolio.ts` with your real email address, phone number, LinkedIn URL, and GitHub URL.
2. **Profile Photo:** Replace the photo slot placeholder in `src/components/HeroSection.tsx` with your portrait image placed under `public/`.
3. **Resume PDF:** Export your CV as `Imran_Uddin_CV.pdf` and place it at `public/Imran_Uddin_CV.pdf`.
4. **Contact Form Endpoint:** Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to a Formspree, Web3Forms, or custom HTTPS endpoint. Without it, the form validates input and explicitly notes that backend integration is required.

## Deployment

- **Vercel:** Connect repository (`vercel.json` is preconfigured). Build command: `npm run build`, output directory: `dist`.
- **Netlify:** Connect repository (`netlify.toml` is preconfigured). Build command: `npm run build`, publish directory: `dist`.
- **GitHub Pages:** Set `VITE_BASE_PATH=/your-repo-name/` during build (`npm run build`) and deploy the `dist/` directory.
