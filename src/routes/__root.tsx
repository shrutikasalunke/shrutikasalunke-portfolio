import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Shrutika Salunke — Premium Web Designer' },
      { name: 'description', content: 'AI Engineering Student & Freelance Web Designer specializing in premium hospitality, lifestyle, and luxury brand websites.' },
      { name: 'keywords', content: 'web designer, premium websites, hospitality websites, luxury brands, Framer Motion, React, UI/UX' },
      { property: 'og:title', content: 'Shrutika Salunke — Premium Web Designer' },
      { property: 'og:description', content: 'Crafting premium digital experiences for cafes, restaurants, fashion, and lifestyle brands.' },
      { property: 'og:type', content: 'website' },
      { name: 'theme-color', content: '#F8F5F0' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
