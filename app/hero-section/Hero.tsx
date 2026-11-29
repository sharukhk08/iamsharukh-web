import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { monaSans } from '../fonts/monaSans'
import { imageAnimation, bodyAnimation } from '../animations/animations'
import ThemeToggle from '../components/ThemeToggle'
import profile from '../../public/sharukh-image.jpeg'

import type { Project } from '../lib/projects'

interface HeroProps {
  onContactClick: () => void
  projects: Project[]
}

const NAV = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/learn', label: 'Learn' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
]

// Hero in a rounded card: headline, two actions, portrait over a faint wordmark,
// and a proof bar. Colours come from theme tokens, so it works in light and dark.
const Hero: React.FC<HeroProps> = ({ onContactClick, projects }) => {
  const reel = projects.slice(0, 6)
  return (
    <motion.section
      className="relative z-10 w-full bg-primary px-3 pt-3 md:px-5 md:pt-5"
      id="home"
      initial="initial"
      animate="animate"
    >
      <div className="relative mx-auto flex min-h-[calc(100svh-24px)] max-w-[1600px] flex-col overflow-hidden rounded-[28px] border border-fg/10 bg-secondary md:rounded-[36px]">
        {/* soft accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
        />
        <header className="relative z-20 flex items-center justify-between px-5 py-5 md:px-10 md:py-8">
          <motion.div variants={bodyAnimation}>
            <Link
              href="/"
              className={`text-[22px] font-extrabold uppercase leading-none md:text-[26px] ${monaSans.className}`}
              aria-label="Sharukh Khan, home"
            >
              Sharukh<span className="text-accent">.</span>
            </Link>
          </motion.div>

          <motion.nav
            aria-label="Main"
            className="hidden items-center gap-8 text-[15px] lg:flex"
            variants={bodyAnimation}
          >
            {NAV.map((link) => (
              <Link key={link.href} href={link.href} className="text-fg-soft transition-colors hover:text-fg">
                {link.label}
              </Link>
            ))}
          </motion.nav>

          <motion.div className="flex items-center gap-3" variants={bodyAnimation}>
            <span className="hidden items-center gap-2 text-[14px] text-fg-soft xl:flex">
              Hisar, India
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </span>
            <ThemeToggle />
            <button
              type="button"
              onClick={onContactClick}
              className="rounded-full border border-fg/40 px-5 py-2.5 text-[14px] font-medium transition-colors hover:bg-fg hover:text-onfg"
            >
              Contact
            </button>
          </motion.div>
        </header>

        <div className="relative z-10 mx-auto grid w-full max-w-[1300px] flex-1 items-center gap-10 px-5 py-8 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col items-start text-left">
            <motion.p className="flex items-center gap-2 rounded-full border border-fg/15 px-4 py-1.5 text-[13px] text-fg-soft" variants={bodyAnimation}>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
              Available for new projects
            </motion.p>

            <motion.h1
              className={`mt-6 text-[44px] font-medium normal-case leading-[1.02] tracking-tight sm:text-[64px] lg:text-[80px] ${monaSans.className}`}
              style={{ textTransform: 'none' }}
              variants={bodyAnimation}
            >
              I build websites and apps that
              <span className="text-accent"> win clients.</span>
            </motion.h1>

            <motion.p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]" variants={bodyAnimation}>
              Full-stack developer, co-founder and CTO at{' '}
              <Link href="https://www.innovaft.com" target="_blank" className="link-slide text-fg" aria-label="Innovaft Website">
                Innovaft
              </Link>
              . I design and build with Next.js, React and React Native, for clients in Haryana and around the world.
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-3" variants={bodyAnimation}>
              <button
                type="button"
                onClick={onContactClick}
                className="btn-fill group flex items-center gap-4 rounded-full border border-fg bg-fg py-3.5 pl-6 pr-5 text-[15px] font-medium text-onfg"
              >
                Start a project
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
              <Link href="/work" className="btn-fill flex items-center gap-3 rounded-full border border-fg/30 py-3.5 px-6 text-[15px] font-medium">
                See my work
              </Link>
            </motion.div>

            <motion.div className="mt-8 flex items-center gap-3" variants={bodyAnimation}>
              <Image
                src={profile}
                priority
                sizes="56px"
                alt="Sharukh Khan"
                className="h-14 w-14 rounded-full object-cover object-top"
              />
              <p className="text-[14px] leading-snug text-fg-soft">
                Sharukh Khan
                <br />
                <span className="text-muted">Hisar, India</span>
              </p>
            </motion.div>
          </div>

          {/* Mobile: a swipeable row of project screens */}
          <div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:hidden" aria-hidden="true">
            {reel.map((p) => (
              <div key={p.slug} className="w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl border border-fg/10 bg-surface-2">
                <Image src={p.cover} alt="" sizes="72vw" className="aspect-[4/3] w-full object-cover object-top" />
              </div>
            ))}
          </div>

          {/* Product reel: three columns of real project screens that scroll on their own */}
          <motion.div
            variants={imageAnimation}
            aria-hidden="true"
            className="relative mx-auto hidden h-[560px] w-full max-w-[560px] grid-cols-2 gap-4 overflow-hidden rounded-[28px] [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)] md:grid"
          >
            {[0, 1].map((col) => (
              <div key={col} className={`flex flex-col gap-4 ${col ? 'animate-reel-down' : 'animate-reel-up'}`}>
                {[...reel.slice(col * 3, col * 3 + 3), ...reel.slice(col * 3, col * 3 + 3)].map((p, i) => (
                  <div key={`${p.slug}-${i}`} className="overflow-hidden rounded-2xl border border-fg/10 bg-surface-2 shadow-lg">
                    <Image src={p.cover} alt="" sizes="260px" className="aspect-[4/3] w-full object-cover object-top" />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.dl
          className="relative z-10 grid grid-cols-3 gap-2 border-t border-fg/10 px-5 py-4 text-[12px] md:px-10 md:py-5 md:text-[14px]"
          variants={bodyAnimation}
        >
          <div className="flex flex-col gap-0.5 md:flex-row md:items-center md:gap-3">
            <dt className="order-2 text-fg-soft md:order-1">Projects shipped</dt>
            <dd className="order-1 text-[18px] font-semibold md:order-2 md:text-[22px]">45+</dd>
          </div>
          <div className="flex flex-col items-center gap-0.5 text-center md:flex-row md:justify-center md:gap-3">
            <dt className="order-2 text-fg-soft md:order-1">Years as a developer</dt>
            <dd className="order-1 text-[18px] font-semibold md:order-2 md:text-[22px]">7</dd>
          </div>
          <div className="flex flex-col items-end gap-0.5 text-right md:flex-row md:items-center md:justify-end md:gap-3">
            <dt className="order-2 text-fg-soft md:order-1">Students trained</dt>
            <dd className="order-1 text-[18px] font-semibold md:order-2 md:text-[22px]">50+</dd>
          </div>
        </motion.dl>
      </div>
    </motion.section>
  )
}

export default Hero
