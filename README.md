# Muhammad Shahroz — Portfolio

A modern, animated freelance portfolio built with Next.js 14, Tailwind CSS, and Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel (recommended)

```bash
npm i -g vercel
vercel
```

Or connect your GitHub repo at vercel.com — it auto-detects Next.js.

## Personalise

| What to change | File |
|---|---|
| Name, tagline, bio | `components/Hero.js`, `components/About.js` |
| Projects list | `components/Projects.js` → `PROJECTS` array |
| Skills | `components/Skills.js` → `SKILLS` array |
| Contact form handler | `components/Contact.js` → `handleSubmit` (`/api/contact`) |
| Email & social links | `components/Navbar.js`, `components/Contact.js`, `components/Footer.js` |
| Colors | `tailwind.config.js` |
| SEO metadata | `app/layout.js` |

## Environment variables

Create a `.env.local` file:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
SMTP_USER=yourgmail@gmail.com
SMTP_APP_PASSWORD=your-google-app-password
MAIL_FROM="Muhammad Shahroz <yourgmail@gmail.com>"
ADMIN_PASSWORD=your-strong-admin-password
ADMIN_SECRET=long-random-secret
```

## Contact + Admin inbox

- `POST /api/contact` saves contact submissions to MongoDB.
- The same route sends acknowledgement mail to the submitter via Gmail SMTP App Password.
- Hidden admin login: `/secret-portal/login`
- Protected inbox route: `/secret-portal/messages`

## Project structure

```
app/
  layout.js       ← SEO metadata
  page.js         ← Section order
  globals.css     ← Animations, scrollbar, grid bg

components/
  Navbar.js       ← Fixed nav with scroll detection
  Hero.js         ← Animated hero + orbiting tech tags
  About.js        ← Bio + stat cards
  Projects.js     ← Filterable project grid
  Skills.js       ← Grouped skill pills
  Contact.js      ← Contact form with success state
  Footer.js       ← Simple footer
```
