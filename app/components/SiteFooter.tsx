import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import SocialLinks from './SocialLinks'
import { CONTACT_EMAIL } from '../lib/contact'
import { locations } from '../lib/locations'
import { services } from '../lib/services'

const EXPLORE = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
  { href: '/blog', label: 'Blog' },
  { href: '/learn', label: 'Learn' },
  { href: '/contact', label: 'Contact' },
]

// One footer for every page: a big closing call to action, link columns,
// a giant faint wordmark and a bottom bar. Uses theme tokens, so it works in light and dark.
export default function SiteFooter({ showCta = true }: { showCta?: boolean }) {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-fg/10 bg-secondary text-fg">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 left-1/2 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />

      <div className="relative mx-auto w-[90%] max-w-[1440px]">
        {showCta && (
          <div className="grid gap-10 border-b border-fg/10 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                Available for new projects
              </p>
              <p className="mt-6 font-[family-name:var(--font-mona)] text-[44px] font-medium leading-[0.98] tracking-tight md:text-[88px]">
                Let&apos;s build something <span className="text-accent">remarkable.</span>
              </p>
            </div>
            <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
              <Link
                href="/contact"
                className="btn-fill group inline-flex items-center gap-3 rounded-full border border-fg bg-fg py-4 pl-7 pr-6 text-[16px] font-medium text-onfg"
              >
                Start a project
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className="link-slide text-[17px] text-fg-soft hover:text-fg">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        )}

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-[family-name:var(--font-mona)] text-[28px] font-extrabold uppercase leading-none">
              Sharukh<span className="text-accent">.</span>
            </Link>
            <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-fg-soft">
              Full-stack developer in Hisar, Haryana. Co-founder and CTO at Innovaft. Working with clients worldwide.
            </p>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>
          <FooterCol title="Services" links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.title }))} />
          <FooterCol title="Explore" links={EXPLORE} />
          <FooterCol title="Locations" links={locations.map((l) => ({ href: `/locations/${l.slug}`, label: l.shortTitle }))} />
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-[family-name:var(--font-mona)] text-[22vw] font-extrabold uppercase leading-[0.78] tracking-tighter text-fg/[0.06]"
      >
        Sharukh
      </p>

      <div className="relative mx-auto flex w-[90%] max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-fg/10 py-6 text-[13px] text-muted">
        <span>© {year} Sharukh Khan. Designed and built in Hisar, India.</span>
        <div className="flex items-center gap-6">
          <Link href="/links" className="link-slide hover:text-fg">Links</Link>
          <Link href="/privacy" className="link-slide hover:text-fg">Privacy</Link>
          <a href="#top" className="group inline-flex items-center gap-2 hover:text-fg">
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-fg/15 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <ArrowUp size={14} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-muted">{title}</p>
      <ul className="mt-5 space-y-3 text-[15px]">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="link-slide text-fg-soft hover:text-fg">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
