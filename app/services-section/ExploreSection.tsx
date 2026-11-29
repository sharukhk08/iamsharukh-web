import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  GraduationCap,
  LayoutTemplate,
  Mail,
  MapPin,
} from 'lucide-react'
import Link from 'next/link'
import IconBadge from '../components/IconBadge'
import Reveal from '../components/Reveal'
import SpotlightCard from '../components/effects/SpotlightCard'
import { monaSans } from '../fonts/monaSans'

// A map of the whole site, so every page is reachable from the home page.
const destinations = [
  { href: '/services', title: 'Services', text: 'Figma to Next.js, dashboards, full-stack and mobile apps, AI-built app cleanup.', icon: LayoutTemplate },
  { href: '/work', title: 'Work', text: 'Selected projects and case studies.', icon: Briefcase },
  { href: '/learn', title: 'Learn', text: 'Mentoring and Innovaft courses.', icon: GraduationCap },
  { href: '/locations', title: 'Locations', text: 'Hisar, Hansi, Bhiwani, Rohtak, Haryana and clients worldwide.', icon: MapPin },
  { href: '/blog', title: 'Blog', text: 'Notes on Next.js, Figma and AI-built apps.', icon: BookOpen },
  { href: '/contact', title: 'Contact', text: 'Start a project or ask about a course.', icon: Mail },
]

// Bento on desktop: wide and narrow cards zig-zag over three rows (2+1, 1+2, 2+1).
const SPANS = ['lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2', '']

const locationClass = 'link-slide font-medium text-fg'

const ExploreSection = () => (
  <section
    className="relative z-10 w-full bg-surface-2 py-20 text-fg md:py-32"
    id="explore"
  >
    <div className="mx-auto w-[90%] lg:max-w-[1440px]">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div>
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Explore
          </p>
          <h2
            className={`${monaSans.className} mt-4 text-[34px] font-medium leading-[1.05] tracking-tight md:text-[56px]`}
          >
            Everything on this site, in one place
          </h2>
        </div>
        <p className="max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px] lg:justify-self-end">
          Looking for a web developer in{' '}
          <Link href="/locations/hisar" className={locationClass}>
            Hisar
          </Link>
          ,{' '}
          <Link href="/locations/haryana" className={locationClass}>
            Haryana
          </Link>
          ,{' '}
          <Link href="/locations/hansi" className={locationClass}>
            Hansi
          </Link>
          ,{' '}
          <Link href="/locations/bhiwani" className={locationClass}>
            Bhiwani
          </Link>{' '}
          or{' '}
          <Link href="/locations/rohtak" className={locationClass}>
            Rohtak
          </Link>
          ?
        </p>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
        {destinations.map(({ href, title, text, icon }, index) => {
          const wide = SPANS[index] !== ''
          return (
            <li key={href} className={SPANS[index]}>
              <Reveal delay={(index % 3) * 80} className="h-full">
                <SpotlightCard className="card-lift h-full rounded-3xl border border-fg/10 bg-secondary">
                  <Link
                    href={href}
                    className={`group flex h-full flex-col p-6 md:p-8 ${wide ? 'lg:min-h-[280px]' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <IconBadge icon={icon} />
                      <ArrowUpRight
                        aria-hidden="true"
                        className="text-muted transition-[transform,color] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                      />
                    </div>
                    <h3
                      className={`${monaSans.className} mt-auto pt-10 font-medium leading-[1.05] tracking-tight ${
                        wide ? 'text-[34px] md:text-[52px]' : 'text-[30px] md:text-[38px]'
                      }`}
                    >
                      {title}
                    </h3>
                    <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-fg-soft">{text}</p>
                  </Link>
                </SpotlightCard>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </div>
  </section>
)

export default ExploreSection
