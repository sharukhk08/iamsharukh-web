import Link from 'next/link'
import { monaSans } from '../fonts/monaSans'
import Aurora from './effects/Aurora'
import ThemeToggle from './ThemeToggle'
import MobileCta from './MobileCta'
import MobileMenu from './MobileMenu'
import { NAV_LINKS } from '../lib/nav'
import SiteFooter from './SiteFooter'
import { ReactNode } from 'react'

export default function SiteShell({ children, hideCta = false }: { children: ReactNode; hideCta?: boolean }) {

  return (
    <div
      className={`scroll-page site-page ${monaSans.variable} relative isolate min-h-screen overflow-x-clip bg-primary pb-20 lg:pb-0 text-fg`}
    >
      <div className="page-hero" aria-hidden="true" />
      <Aurora />
      <header className="mx-auto flex w-[90%] max-w-[1440px] items-center justify-between py-6">
        <Link
          href="/"
          className="font-[family-name:var(--font-mona)] text-[22px] font-extrabold uppercase leading-none md:text-[26px]"
        >
          Sharukh<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-3">
          <nav
            aria-label="Main"
            className="hidden items-center gap-5 text-[15px] font-medium lg:flex xl:gap-7"
          >
            {NAV_LINKS.filter((link) => link.href !== '/').map((link) => (
              <Link key={link.href} href={link.href} className="link-slide text-fg-soft transition-colors hover:text-fg">
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <Link
            href="/contact"
            className="btn-fill rounded-full border border-fg px-4 py-2 text-[13px] font-medium text-fg md:text-[14px]"
          >
            Contact
          </Link>
          <MobileMenu />
        </div>
      </header>

      {children}
      <MobileCta />
      <SiteFooter showCta={!hideCta} />
    </div>
  )
}
