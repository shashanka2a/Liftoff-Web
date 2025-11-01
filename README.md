# Liftoff - Next.js Landing Page

A production-ready Next.js landing page built with TypeScript, Tailwind CSS v4, and modern UI components.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with metadata and fonts
│   └── page.tsx        # Home page
├── src/
│   ├── components/     # React components
│   │   ├── ui/         # shadcn/ui components
│   │   └── ...
│   ├── styles/         # Global styles
│   └── index.css       # Tailwind CSS
├── next.config.ts      # Next.js configuration
├── tsconfig.json       # TypeScript configuration
└── tailwind.config.ts # Tailwind CSS configuration
```

## Features

- ✅ Next.js 15 with App Router
- ✅ TypeScript
- ✅ Tailwind CSS v4
- ✅ Server & Client Components
- ✅ Optimized images with next/image
- ✅ SEO optimized with metadata
- ✅ Motion animations (motion/react)
- ✅ Production-ready configuration

## Technologies

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Radix UI + shadcn/ui
- **Animations:** Motion (formerly Framer Motion)
- **Icons:** Lucide React

## Deployment

This project is ready to deploy on:
- [Vercel](https://vercel.com) (recommended)
- [Netlify](https://netlify.com)
- Any platform supporting Next.js

## License

MIT
