# 3D Scrollytelling Software Engineer Portfolio

A dark-mode, monochrome 3D scrollytelling portfolio template built with **React 19**, **TypeScript**, **Three.js (`@react-three/fiber` & `@react-three/drei`)**, **GSAP ScrollTrigger**, **Tailwind CSS v4**, and an **Express + Resend** backend for live consultation inquiries.

Designed so you can swap in your own name, projects, resume, and email key in minutes.

---

## Features

- **Interactive 3D Scrollytelling Canvas** — Procedural sculpted obsidian monolith with orbiting mineral fragments, Voronoi cellular caustic light rays, a glowing dot-matrix particle wave terrain, and a frosted-glass wireframe containment cube. Zero external HDRI or texture assets required.
- **Non-Overlapping Scroll Choreography** — Smooth damped camera & 3D transitions across 6 full-viewport sections so the 3D scene frames your content cleanly without overlapping text.
- **Interactive Modals** — Project Case Studies drawer with category filters, structured Resume / CV viewer, and a Consultation / Contact modal with form validation and one-click email copy.
- **Built-in Resend Email Backend** — Express API route (`POST /api/consultation`) ready to forward consultation requests straight to your inbox once you add your Resend API key.
- **Software-WebGL Safe & Accessible** — Automatic reduced-motion support (`prefers-reduced-motion`) and lightweight fallback pacing on devices without hardware GPU acceleration.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **3D & Animation:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP (`ScrollTrigger`)
- **Backend & Email:** Express, Resend SDK, `dotenv`, `tsx`

---

## Prerequisites

- **Node.js 22+** (check with `node -v`) — recommended so `node server.ts` works natively in production
- **npm** (comes with Node.js)
- *(Optional)* A free **[Resend](https://resend.com)** account to receive consultation emails from the contact form

---

## Quick Start (Local Setup)

### 1. Clone the repository

```bash
git clone <YOUR_REPO_URL>
cd <YOUR_REPO_FOLDER>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create your `.env` file

Copy the example environment file:

```bash
cp .env.example .env
```

*(On Windows PowerShell: `Copy-Item .env.example .env`)*

You can run the site immediately without an API key, or configure Resend right away (see [Setting Up Consultation Emails with Resend](#setting-up-consultation-emails-with-resend) below).

### 4. Start the development server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## Customize Your Portfolio (5-Minute Setup)

Almost all portfolio content lives in a single object so you don't have to hunt through components.

### 1. Update Your Info, Projects & Resume (`src/App.tsx`)

Open `src/App.tsx` and edit the `PORTFOLIO_DATA` object at the top of the file:

- `identity` — Your name, navbar brand handle (e.g. `YOURNAME.DEV`), role title, contact email, location, availability badge, and copyright year
- `hero` — Hero headline, subtext, and button labels
- `velocity` — Headline, subtext, and the 5-row technical specification table
- `metrics` — Your 4 animated production impact stats (`target`, `decimals`, `prefix`, `suffix`, `displayValue`, `label`)
- `principles` — Your 5 engineering principles cards
- `ecosystem` — The 8 technologies/platforms displayed in the grid
- `closing` — Final CTA copy and footer social links (`socials.github`, `socials.linkedin`, `socials.x`)
- `projects` — Your project case studies (title, category, summary, architecture notes, impact metrics, stack tags, live demo URL, GitHub URL)
- `resume` — Executive summary, education, core competencies, and work experience

### 2. Update Browser Tab Title & SEO Metadata (`index.html`)

Open `index.html` and update:

- `<title>`
- `<meta name="description">`
- `og:title` and `og:description`

### 3. Customize Contact Form Topics (Optional)

Open `src/components/modals/ContactModal.tsx` and edit the `TOPICS` array to match the types of inquiries or services you offer.

### 4. Tweak the 3D Scene (Optional)

- **Scroll positions & scale:** `src/utils/choreography.ts`
- **Monolith shape, mineral texture & orbiting shards:** `src/components/scene/ObsidianMonolith.tsx`
- **Voronoi caustic rays & dust particles:** `src/components/scene/VolumetricRays.tsx`
- **Dot-matrix particle wave:** `src/components/scene/ParticleTerrain.tsx`
- **Frosted glass cube:** `src/components/scene/GlassEnclosureCube.tsx`

---

## Setting Up Consultation Emails with Resend

The `[ GET IN TOUCH ]` / `[ START A CONVERSATION ]` modal submits to `POST /api/consultation` on the Express server, which sends formatted HTML + plain-text emails through Resend with `replyTo` set to the visitor's email.

1. Create a free account at **[resend.com](https://resend.com)**.
2. Go to **API Keys** → **Create API Key** and copy your key (starts with `re_`).
3. Open your `.env` file and fill in your values:

```env
RESEND_API_KEY="re_your_actual_api_key_here"
CONSULTATION_TO_EMAIL="your-email@example.com"
RESEND_FROM_EMAIL="YOURNAME.DEV Consultation <onboarding@resend.dev>"
```

4. Restart the dev server (`Ctrl+C`, then `npm run dev`).
5. Click **`[ GET IN TOUCH ]`** on your site and submit a test message.

> **Important Resend Sandbox Note:** While using the default `onboarding@resend.dev` sender address, Resend only delivers test emails to the **email address you used to sign up for Resend**. To receive emails at any other inbox (or send from `hello@yourdomain.com`), verify your domain in the Resend dashboard under **Domains** and update `RESEND_FROM_EMAIL`.

> **Security Tip:** `.env` is already listed in `.gitignore`. Never commit your real `RESEND_API_KEY` to GitHub.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the Express + Vite development server on `http://localhost:3000` |
| `npm run build` | Builds the production frontend bundle into `dist/` |
| `npm start` | Runs `node server.ts` (set `NODE_ENV=production` to serve `dist/` + `/api/*`) |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |

### Run Unit Tests

```bash
npx tsx --test src/utils/choreography.test.ts src/utils/validation.test.ts src/utils/consultation.test.ts
```

---

## Project Structure

```text
├── server.ts                          # Express server (Vite middleware in dev, dist/ + /api/consultation in prod)
├── index.html                         # HTML shell, Google Fonts (Inter + JetBrains Mono), meta tags
├── .env.example                       # Environment variable template
├── src/
│   ├── App.tsx                        # Main page shell + PORTFOLIO_DATA config
│   ├── index.css                      # Tailwind CSS v4, glassmorphism, film grain, caustics
│   ├── types/
│   │   └── portfolio.ts               # TypeScript interfaces for portfolio data
│   ├── utils/
│   │   ├── choreography.ts            # Pure 3D scroll choreography keyframes & math
│   │   ├── consultation.ts            # Resend email validation, HTML escaping & payload builder
│   │   ├── validation.ts              # Contact form & project filter helpers
│   │   └── webglDetect.ts             # Software WebGL detection helper
│   └── components/
│       ├── scene/                     # Three.js / React Three Fiber 3D components
│       ├── sections/                  # 6 full-viewport scrollytelling sections
│       ├── modals/                    # Projects, Resume, and Contact modals
│       └── ui/                        # Fixed TopNav and monochrome TechLogos
```

---

## Deploying to Production

Because this project includes an Express backend (`server.ts`) for the Resend consultation endpoint, deploy it to any Node.js hosting platform such as **Render**, **Railway**, **Fly.io**, or **DigitalOcean App Platform**:

1. Push your customized repository to GitHub (make sure `.env` is **not** committed).
2. Connect the repository to your hosting provider as a **Node.js Web Service**.
3. Configure the build and start commands:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `NODE_ENV=production npm start`
4. Add your environment variables in the host's dashboard:
   - `NODE_ENV` = `production`
   - `RESEND_API_KEY` = `re_...`
   - `CONSULTATION_TO_EMAIL` = `your-email@example.com`
   - `RESEND_FROM_EMAIL` = `Your Name <hello@yourdomain.com>` *(or `onboarding@resend.dev` for testing)*
   - *(Most hosts automatically inject `PORT`, which `server.ts` reads via `process.env.PORT || 3000`.)*

---

## Troubleshooting

- **`Resend is not configured yet` error in the Contact Modal:** Double-check that `.env` exists in the project root, `RESEND_API_KEY` is set to a real `re_...` key, and you restarted `npm run dev` after editing `.env`.
- **Resend returns a `403` / domain error:** If you haven't verified a custom domain in Resend yet, make sure `RESEND_FROM_EMAIL` uses `onboarding@resend.dev` and `CONSULTATION_TO_EMAIL` matches the exact email address on your Resend account.
- **Port 3000 already in use:** Run with a custom port: `PORT=3001 npm run dev`.
- **Older Node.js version error on `npm start`:** Upgrade to Node.js 22+, or run `NODE_ENV=production npx tsx server.ts`.

---

## License

Free to use, customize, and share for your own personal portfolio. If you found this template helpful, consider giving the repo a star!
