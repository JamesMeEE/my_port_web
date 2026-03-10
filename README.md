# Portfolio Website

เว็บไซต์ Portfolio สำหรับโชว์ผลงาน Web Development, Google Sheets และ Excel

## Tech Stack
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Animation**: Framer Motion + Custom Hooks
- **Backend**: Supabase (PostgreSQL + Storage)
- **Deploy**: Vercel + GitHub

## Features
- 3 Switchable Themes (Neon Dev / Clean Pro / Playful Pop)
- Bilingual (Thai / English)
- Animated cursor trail
- Particle background
- 3D tilt cards
- Terminal typing effect
- Scroll-triggered animations
- Magnetic buttons
- Count-up statistics
- Testimonial carousel
- Contact form (saves to Supabase)

## Getting Started

1. Clone the repo
2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Create a Supabase project at https://supabase.com
   - Run the SQL from `supabase-schema.sql`
   - Create storage buckets: `project-images`, `project-videos`, `avatars`, `profile`
   - Copy your URL and anon key to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open http://localhost:3000

## Deploy to Vercel

1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Supabase Setup

Run the SQL in `supabase-schema.sql` in your Supabase SQL Editor to create the required tables.
