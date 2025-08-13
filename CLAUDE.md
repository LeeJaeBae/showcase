# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Hospital Webtoon Design Showcase built with Next.js 15, featuring 5 unique design concepts for medical storytelling. Each design demonstrates different approaches to integrating webtoon content with hospital/medical themes.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Architecture

### Tech Stack
- **Framework**: Next.js 15.4.6 with App Router
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS v4 with PostCSS
- **Animations**: Framer Motion for interactive elements
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx + tailwind-merge for className composition

### Project Structure
- `/src/app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with Geist font configuration
  - `page.tsx` - Main showcase page listing all designs
  - `/designs/` - Individual design implementations
    - `/clinical/` - Clean clinical with comic integration
    - `/cyberpunk/` - Dark mode cyberpunk aesthetic
    - `/modern-medical/` - Split-screen with teal accents
    - `/storytelling/` - Magazine-style editorial design
    - `/warm/` - Organic shapes with soft colors
- `/src/lib/` - Utility functions
  - `utils.ts` - cn() helper for className merging

### Design Patterns

Each design page follows a consistent implementation pattern:
1. Custom UI components (Button, Card, Badge, etc.) defined in-file
2. Webtoon reader component with episode navigation
3. Responsive layout with mobile menu support
4. Scroll-triggered animations using Framer Motion
5. Back navigation to main showcase

### Key Features
- **Split-screen layouts** with content/webtoon separation
- **Floating navigation** with scroll-aware styling
- **Interactive webtoon readers** with episode switching
- **Responsive design** for all device sizes
- **Modern animations** with Framer Motion hooks

## Import Aliases

The project uses `@/` alias for imports from the `src/` directory:
```typescript
import { cn } from "@/lib/utils"
```

## Component Development Guidelines

When creating new designs or components:
1. Define UI components within the page file for self-contained designs
2. Use the cn() utility for conditional className composition
3. Implement scroll-aware navigation using useScroll and useMotionValueEvent
4. Include a WebtoonReader component with episode navigation
5. Add proper TypeScript interfaces for component props
6. Use Framer Motion for entrance animations and interactions