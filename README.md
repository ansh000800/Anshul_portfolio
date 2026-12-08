# Anshul Sharma — Salesforce Developer Portfolio

Personal portfolio website built with React and Vite, presenting Salesforce Development & Administration projects alongside full-stack web engineering work in a Warm Minimal Editorial layout.

## Tech Stack

- **Framework:** React 18 (functional components, hooks)
- **Build Tool:** Vite 5
- **Styling:** CSS3 with custom properties (`src/styles/variables.css`)
- **Hosting:** Static frontend configured for Netlify (`netlify.toml`)

## Project Structure

```text
├── public/
│   ├── images/
│   │   ├── anshul-portrait.jpg
│   │   └── lead-assignment-system.jpg
│   ├── Anshul-Sharma-Resume.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── FeaturedProjects.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   ├── components.css
│   │   └── responsive.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

The production bundle is output to `dist/`.

## Netlify Deployment

Configured via `netlify.toml`:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA redirect:** `/* -> /index.html` (`200`)

## Updating Content

All portfolio copy, links, projects, experience entries, skills, education details, and Trailhead Superbadges are centralized in `src/data/portfolioData.js`.
