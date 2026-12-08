# Meda Dhruva Teja — Personal Portfolio

A clean, responsive personal portfolio website built with React, Vite, and Tailwind CSS to present my academic background, technical skills, internship experience, data science projects, and verified certifications.

## Overview

- **Role:** Computer Science and Engineering (Data Science) Undergraduate
- **Focus Areas:** Python, SQL, Machine Learning, Data Analysis, and Data Visualization
- **Design:** Minimal dark theme (`#020617` background, `#0F172A` cards, `#2563EB` and `#06B6D4` accents) using Space Grotesk for headings and Inter for body text.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Features

- Responsive navigation bar with mobile menu drawer and smooth section scrolling
- Hero section with project navigation, social links, and public-safe resume PDF download
- First-person About section and quick snapshot
- Categorized technical and soft skills without arbitrary progress bars
- Structured timeline for internship and campus leadership experience
- Applied machine learning project cards with purpose and technology tags
- Education history, verified certification links, and simple contact section with one-click email copy

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── public/
│   ├── favicon.svg                # Site favicon
│   └── Meda_Dhruva_Teja_Resume.pdf # Public-safe downloadable resume
├── src/
│   ├── components/                # Modular UI sections
│   ├── data/portfolioData.js      # Centralized resume-backed content
│   ├── App.jsx                    # Root layout and reveal observer
│   ├── index.css                  # Tailwind setup and base styles
│   └── main.jsx                   # Entry point
├── index.html                     # SEO metadata and Google Fonts
├── tailwind.config.js             # Custom theme tokens
└── vite.config.js                 # Vite config with GitHub Pages base path
```

## Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Dhruva2822/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview the production build locally**
   ```bash
   npm run preview
   ```

## Deployment

`vite.config.js` uses `base: './'`, so the production build works both on root domains (Render, Netlify, Vercel) and subpath hosts (GitHub Pages).

### Render (Static Site)

1. Create a new **Static Site** connected to `https://github.com/Dhruva2822/portfolio`.
2. Set **Build Command** to `npm run build`.
3. Set **Publish Directory** to `dist`.
4. Deploy.

### GitHub Pages

This repository includes `.github/workflows/deploy.yml` for automated deployment.

1. Push your code to the `main` branch on GitHub (`https://github.com/Dhruva2822/portfolio`).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` will automatically build and deploy the site to:
   `https://dhruva2822.github.io/portfolio/`
