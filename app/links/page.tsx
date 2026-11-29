import type { Metadata } from 'next'
import { pageMeta } from '../lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import PageBackdrop from '../components/PageBackdrop'
import Reveal from '../components/Reveal'
import RevealWords from '../components/effects/RevealWords'
import { monaSans } from '../fonts/monaSans'
import { BOOKING_URL } from '../lib/contact'
import { SITE } from '../lib/site'
import profile from '../../public/sharukh-image.jpeg'

export const metadata: Metadata = pageMeta({
  title: 'Links',
  description:
    'All official links for Sharukh Khan: website sections, GitHub, LinkedIn, Contra, Instagram, X, and Innovaft.',
  path: '/links',
})

const groups = [
  {
    title: 'This website',
    links: [
      { label: 'Services', text: 'What I build and fix', href: '/services' },
      { label: 'Work', text: 'Selected projects', href: '/work' },
      { label: 'Learn', text: 'Mentoring and courses in Hisar', href: '/learn' },
      { label: 'Blog', text: 'Practical notes', href: '/blog' },
      { label: 'Contact', text: 'Start a project or ask a question', href: '/contact' },
      { label: 'Book a free call', text: '30 minutes on Cal.com', href: BOOKING_URL },
    ],
  },
  {
    title: 'Profiles',
    links: [
      { label: 'GitHub', text: 'Code', href: SITE.sameAs[0] },
      { label: 'LinkedIn', text: 'Experience and posts', href: SITE.sameAs[1] },
      { label: 'Contra', text: 'Freelance profile', href: SITE.sameAs[2] },
      { label: 'Instagram', text: 'Behind the scenes', href: SITE.sameAs[3] },
      { label: 'X', text: 'Updates', href: SITE.sameAs[4] },
    ],
  },
  {
    title: 'Innovaft',
    links: [
      { label: 'Innovaft', text: 'Web development company in Hisar', href: 'https://innovaft.com/' },
      { label: 'Innovaft portfolio', text: 'Team projects', href: 'https://innovaft.com/portfolio' },
      { label: 'Innovaft courses', text: 'In-person training', href: 'https://learn.innovaft.com/our-courses' },
      { label: 'Free demo class', text: 'Book a first class', href: 'https://innovaft.com/book-a-free-demo' },
    ],
  },
]

// A single page to put in profile bios (Instagram, LinkedIn, X, GitHub) so every
// profile points to the same address, and visitors can reach everything in one tap.
export default function LinksPage() {
  return (
    <main className="mx-auto w-[90%] max-w-[1440px] pt-10 md:pt-16">
      <PageBackdrop />

      {/* Editorial hero: name on the left, portrait card on the right. */}
      <section className="grid items-center gap-12 pb-20 md:pb-32 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            All official links
          </p>
          <h1 className="mt-6 !text-[44px] font-medium leading-[1.02] tracking-tight md:!text-[80px]">
            <RevealWords text="Sharukh Khan" />
          </h1>
          <p className="mt-8 max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
            Full-stack developer and software engineer in Hisar, Haryana. Co-founder and CTO of Innovaft.
          </p>
        </div>
        <Reveal>
          <div className="card-lift mx-auto w-full max-w-[420px] overflow-hidden rounded-3xl border border-fg/10 bg-secondary p-3">
            <div className="img-zoom overflow-hidden rounded-[20px]">
              <Image
                src={profile}
                alt="Sharukh Khan"
                sizes="(max-width: 1024px) 90vw, 420px"
                priority
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {groups.map((group, index) => (
        <section
          key={group.title}
          className="grid gap-10 border-t border-fg/10 py-20 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16"
        >
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className={`${monaSans.className} block text-[44px] font-light leading-none text-accent md:text-[56px]`}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <h2 className="mt-5 text-[28px] font-medium tracking-tight md:text-[32px]">{group.title}</h2>
          </div>
          <Reveal>
            <ul className="grid gap-4 sm:grid-cols-2">
              {group.links.map((link) => {
                const external = /^https?:/.test(link.href)
                const classes =
                  'card-lift group flex h-full items-center justify-between gap-4 rounded-3xl border border-fg/10 bg-secondary px-6 py-5'
                const body = (
                  <>
                    <span className="min-w-0">
                      <span className="block text-[18px] font-medium">{link.label}</span>
                      <span className="mt-0.5 block text-[14px] text-muted">{link.text}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-fg/15 transition-colors group-hover:border-accent group-hover:text-accent"
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </>
                )
                return (
                  <li key={link.href}>
                    {external ? (
                      <a href={link.href} target="_blank" rel="me noopener noreferrer" className={classes}>
                        {body}
                      </a>
                    ) : (
                      <Link href={link.href} className={classes}>
                        {body}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </section>
      ))}
    </main>
  )
}
