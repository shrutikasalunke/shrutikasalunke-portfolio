# AGENTS.md — Portfolio Architecture

## Project Type
Single-page portfolio built with TanStack Start (React SSR framework). All portfolio content is on the `/` route. Other template routes (`/blog`, `/projects`, `/resume`) remain but are not linked from the portfolio navigation.

## Key Directories

```
src/
  routes/
    index.tsx          ← Main portfolio page (the whole site)
    __root.tsx         ← HTML shell, meta tags, fonts
  components/
    CustomCursor.tsx   ← Animated cursor (dot + ring with lerp)
    PageLoader.tsx     ← Full-screen intro loader (2.2s, gold reveal)
    Navbar.tsx         ← Fixed nav with glass morphism on scroll
    HeroSection.tsx    ← Full-screen hero with 3D browser mockup
    AboutSection.tsx   ← About text + code editor visual + skill pills
    MarqueeBanner.tsx  ← Infinite scrolling ticker
    ProjectsSection.tsx ← 3D tilt cards + case study modal
    ServicesSection.tsx ← Services grid with hover flip
    WhySection.tsx     ← Dark section with luxury grid layout
    ContactSection.tsx ← Contact form + social links
    Footer.tsx         ← Minimal dark footer
    WhatsAppButton.tsx ← Fixed floating WhatsApp FAB
    MagneticButton.tsx ← Reusable magnetic hover button wrapper
public/
  bb-video.mp4         ← Bourbon & Breeze showcase video
  waffle-video.mp4     ← The Waffle Bistro showcase video
```

## Design Tokens
All colors are hardcoded hex values matching the brand palette — arbitrary Tailwind values (`bg-[#F8F5F0]`). Custom CSS classes like `.gold-text`, `.glass`, `.float-animation`, `.cursor-dot` are in `styles.css`.

## Animation Philosophy
- Entrance animations use `whileInView` with `once: true`
- Easing: `[0.25, 0.46, 0.45, 0.94]` (Apple-style ease) throughout
- Framer Motion `useMotionValue` + `useSpring` for mouse parallax
- CSS animations for continuous effects (float, pulse, marquee)

## Adding Projects
Projects are hardcoded in `ProjectsSection.tsx` as a `projects` array. Add entries there; case study content is inline in the same object.

## Conventions
- Components use `'use client'` directive (TanStack Start convention)
- All components are self-contained
- TypeScript strict mode
- Videos autoplay muted looped in cards; controls enabled in case study modal
