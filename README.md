# SM Aesthetic Clinic

Premium aesthetic medicine website built with [Next.js](https://nextjs.org) (App Router), [Tailwind CSS](https://tailwindcss.com), and [Framer Motion](https://www.framer.com/motion/).

## Tech Stack

| Layer          | Choice                                                   |
| -------------- | -------------------------------------------------------- |
| Framework      | Next.js 16 (App Router, Turbopack)                       |
| Styling        | Tailwind CSS 3.4 + `tailwind-merge`                      |
| Animations     | Framer Motion 12                                         |
| Forms          | react-hook-form + zod validation                         |
| Icons          | lucide-react + react-icons                               |
| Deployment     | Vercel (recommended)                                     |

## Getting Started

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+ (ships with Node)

### 1. Clone & install

```bash
git clone https://github.com/your-org/sm-aesthetic-clinic.git
cd sm-aesthetic-clinic
npm install
```

### 2. Environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable                         | Required | Description                                                  |
| -------------------------------- | -------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Yes      | Your [Formspree](https://formspree.io) form endpoint URL.    |

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, metadata, JSON-LD)
│   ├── page.tsx            # Home page
│   ├── about/
│   ├── services/
│   │   └── [slug]/         # Dynamic service detail pages
│   ├── doctors/
│   │   └── [slug]/         # Dynamic doctor profile pages
│   ├── gallery/
│   ├── contact/
│   ├── sitemap.ts          # Auto-generated sitemap.xml
│   └── robots.ts           # Auto-generated robots.txt
├── components/
│   ├── layout/             # Navbar, Footer, PageTransition
│   ├── sections/           # Hero, ServicesSection, DoctorsSection, etc.
│   ├── ui/                 # Reusable UI primitives
│   └── booking/            # Booking form (Formspree)
├── contexts/               # React contexts (MobileMenu)
├── data/                   # Seed data (services, doctors, gallery, testimonials)
└── globals.css             # Tailwind directives + global styles
```

## Deployment to Vercel

### Automatic (recommended)

1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New → Project**.
3. Import your repository.
4. Vercel auto-detects Next.js — no build settings to change.
5. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — your Formspree endpoint URL.
6. Click **Deploy**.

### Post-deployment

- Set your custom domain under **Project Settings → Domains**.
- Add the required DNS records (Vercel walks you through this).
- Update the `metadataBase` URL in `src/app/layout.tsx` to your production domain.
- Update the canonical URL in `src/app/layout.tsx` if different from `smaestheticclinic.com`.
- Replace `public/og-image.svg` with a PNG/JPEG (1200×630) for social previews.

## Custom Domain Setup (Vercel)

1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Enter your domain (e.g. `smaestheticclinic.com` or `smclinic.in`).
3. Vercel will show you the DNS records to add at your domain registrar:
   - **A records** pointing to Vercel's IP addresses, **or**
   - **CNAME record** pointing `www` to `cname.vercel-dns.com`.
4. Add the DNS records at your registrar (GoDaddy, Namecheap, etc.).
5. Wait for propagation (5–30 minutes), then Vercel will provision an SSL certificate automatically.

## Updating Content

- **Services, Doctors, Gallery, Testimonials** → edit the files in `src/data/`.
- **Navbar links** → edit the `NAV_LINKS` array in `src/components/layout/Navbar.tsx`.
- **Footer contact info** → edit `src/components/layout/Footer.tsx`.
- **SEO metadata** → edit the `metadata` exports in each `page.tsx`.
- **JSON-LD structured data** → edit `src/components/JsonLd.tsx` (update geo coordinates with real values).

## License

Private — all rights reserved.
