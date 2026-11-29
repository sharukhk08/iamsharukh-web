// "Latest updates" shown on /resume. Newest first. Add one line here to post an update:
// the page and its link preview (LinkedIn, X, Threads) update after the next deploy.
// Only write things that are true and that you can show.
export type Update = { date: string; title: string; text: string; href?: string }

export const updates: Update[] = [
  {
    date: '2026-11',
    title: 'Portfolio grows to 45+ projects',
    text: 'Added 40+ live projects with case studies: SaaS products, AI tools, agency, finance, education and e-commerce sites. Light and dark theme added.',
    href: '/work',
  },
  {
    date: '2026-10',
    title: 'New AI Automation course at Innovaft Learn',
    text: 'Replaced the CMS and WordPress course with a practical AI Automation course in Hisar.',
    href: '/learn',
  },
  {
    date: '2026-10',
    title: 'About page: my journey',
    text: 'A timeline of 7 years of client work, Innovaft and teaching, with real numbers: 50+ students trained, 10 placed.',
    href: '/about',
  },
]
