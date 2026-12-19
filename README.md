# Solis Hospitality — Full-Stack Hospitality Consulting Platform

A production-ready Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and MongoDB Atlas full-stack website and Admin CMS/CRM for a hospitality & restaurant consulting agency, designed around a Yellow (`#FFC928`) & White (`#FFFFFF`) editorial design system.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, React 19, Tailwind CSS v4, Framer Motion, Lucide React, React Hook Form, Zod, Sonner, Recharts
- **Backend:** Next.js Route Handlers, Node.js runtime, MongoDB Atlas + Mongoose
- **Auth & Security:** JWT (`jose`) in HTTP-only cookies, `bcryptjs` password hashing, Next.js Edge Middleware route protection, login & enquiry rate limiting, Zod validation, honeypot spam protection
- **Media & Notifications:** Cloudinary (`cloudinary`) image uploads/deletes, Nodemailer (`nodemailer`) SMTP enquiry alerts

## Public Routes

- `/` — Homepage (Hero, Client Marquee, Expertise, Who We Serve, Build/Scale/Sustain Pillars, Portfolio Case Studies, Ideology, Animated Statistics, Why Choose Us, Testimonials Carousel, Enquiry CTA Form, Footer)
- `/about` — About Us
- `/services` — Complete Service Directory
- `/services/build`, `/services/scale`, `/services/sustain` — Pillar Pages
- `/services/[slug]` — Individual Dynamic Service Pages
- `/projects` & `/projects/[slug]` — Searchable/Filterable Portfolio & Case Studies
- `/knowledge-base` & `/knowledge-base/[slug]` — Searchable Blog & Articles
- `/partners` — India & International Franchise Expansion
- `/contact` — Consultation Form & Office Details
- `/privacy-policy` & `/terms-and-conditions`
- `/sitemap.xml` & `/robots.txt`

## Admin Routes

- `/admin/login` — Secure Admin Sign In
- `/admin/dashboard` — KPI Cards, Recharts Lead & Pipeline Analytics, Recent Enquiries
- `/admin/enquiries` — Lead Search, Status Filter, Inspection Modal, Notes, CSV Export
- `/admin/services` — Full Services CRUD + Cloudinary Uploads + SEO Metadata
- `/admin/projects` — Full Projects/Case Studies CRUD + Metrics & Gallery
- `/admin/clients` — Client Logo Marquee CRUD
- `/admin/testimonials` — Testimonials CRUD
- `/admin/blog` — Knowledge Base / Blog CRUD (Draft/Published)
- `/admin/settings` — Company Info, Hero Copy, Statistics, Social Links & SEO Defaults

## Quick Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your MongoDB Atlas URI, `AUTH_SECRET`, Cloudinary credentials, SMTP credentials, and initial admin email/password:

   ```bash
   cp .env.example .env.local
   ```

3. **Create the initial admin account & seed MongoDB**

   ```bash
   npm run create-admin
   npm run seed
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Typecheck, Lint, and Production Build**

   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
