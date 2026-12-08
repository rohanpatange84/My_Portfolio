# Rohan Patange — Java Full Stack Developer Portfolio

A modern, animated, dark-themed personal portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Three.js**.

## Folder Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages automated CI/CD deployment
├── public/
│   ├── favicon.svg                # Custom SVG favicon
│   └── resume/
│       └── Rohan_Patange_Resume.pdf  # Replace with your final resume PDF
├── src/
│   ├── assets/images/             # Optimized SVG project preview illustrations
│   ├── components/
│   │   ├── common/                # CustomCursor, LoadingScreen, ParticleBackground, GlowButton, SectionHeading
│   │   ├── layout/                # Navbar (animated underline), Footer
│   │   └── sections/              # Hero (+ Hero3DCanvas), About, Skills, JavaExpertise, Projects, Education, Certifications, Experience, GitHub, Contact
│   ├── config/
│   │   └── portfolioConfig.js     # Central configuration for all personal info, links, resume, contact endpoint, etc.
│   ├── data/
│   │   ├── projectsData.js
│   │   └── skillsData.js
│   ├── hooks/
│   │   ├── useGithubProfile.js
│   │   └── useReducedMotionPref.js
│   ├── pages/
│   │   └── HomePage.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## Getting Started (Local Development)

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### 3. Build for Production

```bash
npm run build
npm run preview
```

## Personalizing Your Portfolio

All editable details live in **`src/config/portfolioConfig.js`**:

1. **Email & LinkedIn**: Update `links.email`, `links.isEmailPlaceholder: false`, `links.linkedin`, and `links.isLinkedinPlaceholder: false`.
2. **Resume PDF**: Replace `public/resume/Rohan_Patange_Resume.pdf` with your actual resume PDF and set `resume.isPlaceholder: false`.
3. **Profile Image**: Place your photo in `public/images/profile.jpg` and set `personal.profileImage: `${base}images/profile.jpg``.
4. **Certifications & Experience**: Add verified objects to `certifications` or `experiences` arrays (Experience section automatically appears once populated).
5. **Contact Form Service**: Set either `contactService.formspreeEndpoint` (e.g., `https://formspree.io/f/your_id`) or `contactService.web3FormsAccessKey` to enable live form submissions.

## GitHub Pages Deployment

This repository is pre-configured for **GitHub Pages** using **GitHub Actions** (`.github/workflows/deploy.yml`) and dynamic `base` resolution in `vite.config.js`.

### Steps to Deploy:

1. Push this project to a GitHub repository (on the `main` branch):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio build"
   git branch -M main
   git remote add origin https://github.com/rohanpatange84/<your-repo-name>.git
   git push -u origin main
   ```
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically runs `npm ci`, builds `dist/` with the correct repository base path, and publishes to GitHub Pages.
