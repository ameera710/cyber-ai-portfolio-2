# Cybersecurity × AI × Web Development Portfolio

A production-ready portfolio starter built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Lucide React. It is designed to present verified work in cybersecurity, artificial intelligence, secure web development, and full-stack engineering without inventing personal credentials or project claims.

## Features

- Responsive navigation with mobile menu
- Arabic / English language switcher with automatic RTL/LTR direction
- Language preference saved in the browser
- Modern hero and reusable section components
- Centralized profile, skills, and project data
- Filterable projects gallery
- Dynamic `/projects/[slug]` case-study routes
- Security-focused project fields
- Accessible focus states and semantic HTML
- Reduced-motion support
- SEO metadata and Open Graph defaults
- Contact form with transparent `mailto` fallback
- GitHub- and Vercel-ready structure

## Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure

```text
src/
  app/
    page.tsx
    about/page.tsx
    projects/page.tsx
    projects/[slug]/page.tsx
    contact/page.tsx
  components/
    animations/
  data/
    profile.ts
    projects.ts
    skills.ts
public/
  projects/
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Customization

### 1. Personal information

Edit:

```text
src/data/profile.ts
```

Replace:

- `[YOUR NAME]`
- `[YOUR EMAIL]`
- `[YOUR GITHUB]`
- `[YOUR LINKEDIN]`

### 2. Projects

To add a new project, edit only:

```text
src/data/projects.ts
```

Add a new object to the `projects` array. Dynamic project pages are generated automatically from the `slug`.

### 3. Project images

Add verified screenshots to:

```text
public/projects/
```

Then reference them from the project object in `src/data/projects.ts`.

The included SVGs are clearly labeled placeholders and should be replaced with real screenshots.

### 4. Arabic / English content

The portfolio includes a built-in bilingual system without an extra translation dependency. The language switcher is in the navbar. Arabic automatically changes the document direction to RTL, while English uses LTR.

Edit bilingual content in:

```text
src/data/profile.ts
src/data/projects.ts
src/data/skills.ts
src/i18n/
```

### 5. Skills

Edit:

```text
src/data/skills.ts
```

Keep only technologies supported by your real projects and experience.

## Deployment on Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js build settings.
4. Deploy.
5. Add environment variables only if you later introduce a feature that genuinely requires them.

This starter does not require environment variables or paid external services.

## Security / Secrets

Never commit:

- `.env`
- `.env.local`
- API keys
- tokens
- passwords
- credentials

The included `.gitignore` excludes common environment files.

## Contact Form

No backend or email service is configured. The form prepares a `mailto:` draft when a real email is configured in `src/data/profile.ts`. It does not claim to submit messages to a server.

## Source Fidelity

The provided portfolio brief referenced additional source files for the IT Support Ticket Management System and INTELEYE. Those files were not included in the supplied material used for this build. Therefore, unsupported details remain explicit placeholders instead of being invented.
