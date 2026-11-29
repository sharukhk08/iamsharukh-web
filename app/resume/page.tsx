import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { pageMeta } from '../lib/seo'
import { BOOKING_URL, contactHref } from '../lib/contact'
import { getProjects } from '../lib/projects'
import { SITE } from '../lib/site'
import { STACK } from '../lib/stack'
import { updates } from '../lib/updates'
import PrintButton from './PrintButton'

export const metadata: Metadata = pageMeta({
  title: 'Resume',
  description:
    'Resume of Sharukh Khan: full-stack developer with 7 years of experience, co-founder and CTO of Innovaft, 45+ shipped projects and the latest updates.',
  path: '/resume',
})

const highlights = [
  {
    role: 'Co-founder & CTO',
    org: 'Innovaft, Hisar',
    text: 'Lead the technical side of a web and app development company, from the first client conversation to the last bug.',
  },
  {
    role: 'Full-stack developer',
    org: 'Freelance and client work',
    text: 'Seven years building websites, web apps, mobile apps and automations for businesses in India, Europe, the UK, Australia and beyond.',
  },
  {
    role: 'Mentor and teacher',
    org: 'Innovaft Learn',
    text: 'Trained 50+ students by building real projects, and helped 10 of them get placed in jobs.',
  },
]

const links = [
  ['Website', SITE.url],
  ['LinkedIn', SITE.sameAs[1]],
  ['GitHub', SITE.sameAs[0]],
  ['X', SITE.sameAs[4]],
  ['Contra', SITE.sameAs[2]],
] as const

export default function ResumePage() {
  const featured = getProjects().slice(0, 8)

  return (
    <main className="mx-auto w-[90%] max-w-[1200px] pb-20 pt-12 md:pb-32 md:pt-20">
      <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Resume</p>
      <h1 className="mt-6 text-[44px] font-medium leading-[1.02] tracking-tight md:text-[80px]">Sharukh Khan</h1>
      <p className="mt-3 text-[18px] text-fg-soft md:text-[22px]">{SITE.jobTitle}</p>
      <p className="mt-2 text-[15px] text-muted">Hisar, Haryana, India · Clients worldwide</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">
      <aside className="lg:sticky lg:top-24 lg:self-start">
      <ul className="flex flex-col gap-3 border-y border-fg/10 py-6 text-[14px]">
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="link-slide">
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="no-print mt-8 flex flex-col items-start gap-3">
        <Link
          href={contactHref()}
          className="flex items-center gap-3 rounded-full bg-fg py-3 pl-6 pr-5 text-[14px] font-medium text-onfg transition-transform hover:scale-[1.03]"
        >
          Hire me <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-fill rounded-full border border-fg/30 px-6 py-3 text-[14px] font-medium"
        >
          Book a 30-minute call
        </a>
        <PrintButton />
      </div>

      </aside>
      <div>
      <section className="border-t border-fg/10 pt-12 lg:border-t-0 lg:pt-0" aria-labelledby="summary">
        <h2 id="summary" className="font-medium leading-[1.02] tracking-tight text-[34px] md:text-[56px]">Summary</h2>
        <p className="mt-3 max-w-[760px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
          {SITE.description}
        </p>
      </section>

      <section className="mt-16 border-t border-fg/10 pt-12 md:mt-24 md:pt-16" aria-labelledby="experience">
        <h2 id="experience" className="font-medium leading-[1.02] tracking-tight text-[34px] md:text-[56px]">Experience</h2>
        <ul className="mt-10 divide-y divide-fg/10 border-y border-fg/10">
          {highlights.map((item) => (
            <li key={item.role} className="grid gap-3 py-8 md:grid-cols-[1fr_2fr] md:gap-12">
              <div>
                <p className="text-[22px] font-medium tracking-tight md:text-[26px]">{item.role}</p>
                <p className="mt-1 text-[14px] text-accent">{item.org}</p>
              </div>
              <p className="text-[16px] leading-relaxed text-fg-soft md:text-[18px]">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-t border-fg/10 pt-12 md:mt-24 md:pt-16" aria-labelledby="skills">
        <h2 id="skills" className="font-medium leading-[1.02] tracking-tight text-[34px] md:text-[56px]">Skills</h2>
        <ul className="mt-10 flex flex-wrap gap-2">
          {STACK.map((skill) => (
            <li key={skill} className="rounded-full border border-fg/20 px-4 py-2 text-[14px]">{skill}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-t border-fg/10 pt-12 md:mt-24 md:pt-16" aria-labelledby="work">
        <h2 id="work" className="font-medium leading-[1.02] tracking-tight text-[34px] md:text-[56px]">Selected work</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {featured.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                className="flex h-full flex-col rounded-[28px] border border-fg/10 bg-secondary p-6 card-lift md:p-8"
              >
                <span className="text-[17px] font-semibold">{project.name}</span>
                <span className="mt-1 line-clamp-2 text-[14px] text-muted">{project.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/work" className="no-print link-slide mt-6 inline-flex items-center gap-2 text-[14px]">
          See all projects <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </section>

      <section className="mt-16 border-t border-fg/10 pt-12 md:mt-24 md:pt-16" aria-labelledby="updates">
        <h2 id="updates" className="font-medium leading-[1.02] tracking-tight text-[34px] md:text-[56px]">Latest updates</h2>
        <ol className="mt-10 space-y-10 border-l border-fg/10 pl-8">
          {updates.map((item) => (
            <li key={item.title} className="relative">
              <span aria-hidden="true" className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
              <p className="text-[12px] font-semibold uppercase tracking-wide text-muted">{item.date}</p>
              <p className="mt-1 text-[18px] font-semibold">
                {item.href ? (
                  <Link href={item.href} className="link-slide">{item.title}</Link>
                ) : (
                  item.title
                )}
              </p>
              <p className="mt-1 max-w-[700px] text-[15px] leading-relaxed text-fg-soft">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
      </div>
      </div>
    </main>
  )
}
