# Rakshita Musunuri — Portfolio

An editorial personal portfolio built with React, TypeScript, Vite, CSS, Motion for React, and Lucide.

## Run locally

```sh
npm install
npm run dev
```

## Update your portfolio content

Edit [`src/data/portfolio.ts`](./src/data/portfolio.ts) to update the visible portfolio content in one place. It contains:

- Your name, role, location, page title, and description
- Navigation labels and the hero and about sections
- Featured projects, their case-study details, and technology lists
- Skills, experience, and education
- Contact details, social links, and footer copy

The site layout and styling are separate from this content file. You can edit the CSS files under `src/styles/` if you want to change the design.

## Update your resume

Replace `public/resume.pdf` with your latest PDF, keeping the filename `resume.pdf`. The download links will continue to work without code changes.

## Production build

```sh
npm run build
npm run preview
```
