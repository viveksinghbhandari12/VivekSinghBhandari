# Developer Portfolio — Vivek Bhandari

A modern, responsive, and animated developer portfolio showcasing my **skills, projects, experience, certifications, and DSA journey**.

Built with a focus on clean UI, smooth interactions, performance, and accessibility.

## 🚀 Tech Stack

* **React 19 + Vite** — Frontend and development environment
* **Tailwind CSS v4** — Styling and responsive design
* **Framer Motion** — Animations and transitions
* **Lucide React + React Icons** — Icons and brand logos
* **GitHub REST API** — Dynamic GitHub profile/repository data

## ✨ Features

* Responsive design across desktop, tablet, and mobile
* Smooth animations and page transitions
* Interactive project showcase
* Skills and technology sections
* Experience timeline
* Certificates section
* DSA / LeetCode statistics
* GitHub profile and repository integration
* Contact section
* Keyboard-accessible command palette
* Reduced-motion support for accessibility
* Graceful fallback when the GitHub API is unavailable

## 🛠️ Getting Started

### 1. Clone the repository


```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Add your personal configuration to `.env`.

> **Note:** Variables prefixed with `VITE_` are exposed in the client-side build. Never store private API keys, secrets, or GitHub tokens in them.

### 4. Start the development server

```bash
npm run dev
```

## 📦 Production Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## ✏️ Updating Portfolio Content

Most portfolio content is organized inside:

```text
src/data/
```

| File              | Purpose                                               |
| ----------------- | ----------------------------------------------------- |
| `portfolio.js`    | Name, role, bio, links, navigation, and about section |
| `skills.js`       | Skills, technologies, and skill groups                |
| `projects.js`     | Project cards and featured project                    |
| `experience.js`   | Experience and education timeline                     |
| `certificates.js` | Certificates and achievements                         |
| `dsa.js`          | LeetCode / DSA statistics                             |

To mark a project as the featured project:

```js
{
  featured: true
}
```

## 🔗 Environment Variables

The `.env` configuration can be used for:

* Email address
* GitHub username
* LinkedIn profile
* Resume URL
* Optional contact-form endpoint

The contact form requires `VITE_FORM_ENDPOINT` to send submissions through a backend service such as Formspree or a custom serverless function.

Without an endpoint, visitors are directed to contact me through email instead.

## 🐙 GitHub Integration

The portfolio uses the public, unauthenticated GitHub REST API directly from the browser.

If the API is unavailable or reaches its rate limit, the portfolio automatically falls back to static data so the GitHub section continues to work without breaking the site.

## ⌨️ Command Palette

Press:

```text
Ctrl + K
```

on Windows/Linux or:

```text
Cmd + K
```

on macOS to open the command palette.

## ♿ Accessibility

Animations respect the user's:

```text
prefers-reduced-motion
```

setting to provide a more accessible experience for users who prefer reduced motion.

## 🚀 Deployment

This project is a static Vite application and can be deployed to platforms such as:

* Vercel
* Netlify
* GitHub Pages
* Any static hosting provider

Build the project with:

```bash
npm run build
```

Then deploy the generated:

```text
dist/
```

directory.

> Remember to configure your environment variables in your hosting provider's dashboard rather than committing your `.env` file.

## 📄 License

This project is intended as a personal developer portfolio.
