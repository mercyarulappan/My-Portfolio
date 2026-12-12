# Mercy — Developer Portfolio

<p align="center">
  <strong>A modern, responsive developer portfolio built to showcase my projects, skills, certifications, and professional journey.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Motion-Animations-0055FF?logo=framer&logoColor=white" alt="Motion" />
</p>

## About

This portfolio represents my work as a Computer Science Engineering student and software developer. It highlights my interests in full-stack development, problem solving, modern web technologies, databases, and AI-powered applications.

The site features a polished single-page experience with smooth scrolling, animated sections, a responsive navigation menu, dark/light theme support, certificate previews, project showcases, and contact information.

## Features

- Animated hero, about, skills, projects, certificates, and contact sections
- Responsive desktop and mobile navigation
- Dark and light theme support
- Filterable technical skill cards
- Animated progress indicators
- Featured project cards with live demos and GitHub links
- Full-screen certificate image preview
- Smooth scrolling powered by Lenis
- Star and particle background effects
- Loading screen using `merix-flow`

## Built With

- **Frontend:** React 19, JavaScript, HTML, CSS
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4
- **Animations:** Motion and custom CSS
- **Routing:** React Router DOM
- **Smooth Scrolling:** Lenis
- **Icons:** Lucide React, React Icons, and Font Awesome
- **UI Utilities:** Radix UI Toast, Class Variance Authority, clsx
- **Linting:** Oxlint

## Featured Projects

| Project | Description | Technologies | Links |
|---|---|---|---|
| **Sky Buddy** | Weather application displaying live temperature, humidity, and wind data. | HTML, CSS, JavaScript, Weather API | [Live Demo](https://skybuddy-mercy.netlify.app/) |
| **SHOPEASE** | Full-stack e-commerce application for browsing products, managing carts, and processing orders. | React, Spring Boot, MySQL | [Live Demo](https://shopeaseapp7.netlify.app/) · [GitHub](https://github.com/mercyarulappan/EcommerceSystem) |
| **AI Compiler** | Code execution platform with error detection and AI-generated debugging explanations. | Python, GROQ AI, Streamlit | [GitHub](https://github.com/mercyarulappan/ai-code-debugger) |
| **LeetLens** | Chrome extension that analyzes LeetCode problems and generates test cases using Gemini. | JavaScript, Chrome Manifest V3, Gemini API | [GitHub](https://github.com/mercyarulappan/LeetLens) |
| **MerixFlow** | Published React npm package containing 30+ customizable loader designs. | React, CSS, JavaScript, Vite, npm | [Showcase](https://merix-flow-showcase-b4sb.vercel.app/) · [GitHub](https://github.com/mercyarulappan/merix-flow) |
| **Toast Pro** | Custom React toast notification library with themes, positions, and configurable options. | React, CSS, JavaScript, Vite, npm | [GitHub](https://github.com/mercyarulappan/mercy-toast-pro) |
| **Articraft** | Full-stack art and handcraft e-commerce platform. | React, CSS, JavaScript, Express, MongoDB | [GitHub](https://github.com/EPriyadharshini/articraft) |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone <your-repository-url>
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

```text
portfolio/
├── public/
│   ├── certificates/       # Certificate images
│   └── projects/           # Project preview images
├── src/
│   ├── assets/             # Profile and hero images
│   ├── components/         # Reusable page sections
│   ├── lib/                # Shared utility functions
│   ├── pages/              # Application pages
│   ├── App.jsx             # Router and global setup
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Customization

- Update personal information and links in `src/components/AboutMe.jsx` and `src/components/Contact.jsx`.
- Add or edit project cards in `src/components/Projects.jsx`.
- Add or edit skills in `src/components/Skills.jsx`.
- Add or edit certificates in `src/components/Certificates.jsx`.
- Replace images in `public/projects/`, `public/certificates/`, and `src/assets/`.
- Update global colors and styles in `src/index.css` and `src/App.css`.
- Update the browser title, description, favicon, and theme color in `index.html`.

## Contact

- **Email:** [arulappanmercy@gmail.com](mailto:arulappanmercy@gmail.com)
- **Phone:** [+91 63602 81801](tel:+916360281801)
- **Location:** Michaelpuram, Kallakurichi
- **LinkedIn:** [mercy-arulappan](https://www.linkedin.com/in/mercy-arulappan)
- **GitHub:** [mercyarulappan](https://github.com/mercyarulappan)
- **LeetCode:** [MercySA](https://leetcode.com/u/MercySA/)
