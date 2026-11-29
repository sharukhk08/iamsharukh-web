import type { Metadata } from 'next'
import { pageMeta } from '../lib/seo'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { monaSans } from '../fonts/monaSans'
import CountUp from '../components/effects/CountUp'
import InnovaftBand from '../components/InnovaftBand'
import ProjectStrip from '../components/ProjectStrip'
import Magnet from '../components/effects/Magnet'
import ShapeWaves from '../components/effects/ShapeWaves'
import LottiePlayer from '../components/LottiePlayer'
import RevealWords from '../components/effects/RevealWords'
import SpotlightCard from '../components/effects/SpotlightCard'
import IconBadge from '../components/IconBadge'
import Reveal from '../components/Reveal'
import { COURSE_ICONS } from '../lib/icons'
import { contactHref } from '../lib/contact'
import { courses } from '../lib/courses'
import { JsonLd } from '../lib/jsonLd'
import { HISAR_OFFICE } from '../lib/locations'
import { SITE } from '../lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Learn: Mentoring & Innovaft Courses in Hisar',
  description:
    'Learn web and app development in Hisar with Innovaft: UI/UX, frontend, backend, full stack, mobile and AI automation, with mentoring from a 7-year developer.',
  path: '/learn',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Learn',
          item: `${SITE.url}/learn`,
        },
      ],
    },
    ...courses.map((course) => ({
      '@type': 'Course',
      name: course.name,
      description: course.summary,
      provider: { '@type': 'Organization', '@id': `${SITE.url}/#innovaft`, name: SITE.company.name, url: SITE.company.url },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'onsite',
        location: {
          '@type': 'Place',
          name: 'Innovaft, Hisar',
          address: { '@type': 'PostalAddress', addressLocality: 'Hisar', addressRegion: 'Haryana', addressCountry: 'IN' },
        },
      },
    })),
  ],
}

const faqs = [
  {
    q: 'Do I need any experience?',
    a: 'No. The courses are designed for beginners and also work if you want to build on skills you already have.',
  },
  {
    q: 'Are classes online or in person?',
    a: 'Classes are in person at the Innovaft centre in Hisar, with online support when you need it.',
  },
  {
    q: 'Can I try a class first?',
    a: 'Yes. Innovaft offers a free first class and a free demo, so you can meet the mentors and see how it works before deciding.',
  },
  {
    q: 'What if I find it hard to keep up?',
    a: 'Tell us early. We look at where you are stuck and adjust, and if the path is not right for you, we help you work out a better direction.',
  },
]

// Shared design tokens for this page's editorial layout.
const display = `${monaSans.className} font-medium tracking-tight`
const card = 'card-lift rounded-3xl border border-fg/10 bg-secondary'
const eyebrow = 'flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted'
const sectionGrid =
  'grid gap-10 border-t border-fg/10 py-20 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16'

// Left column of a numbered section: big number and the section heading.
function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="lg:sticky lg:top-28 lg:self-start">
      <span className={`${monaSans.className} block text-[44px] font-light leading-none text-accent md:text-[56px]`}>
        {n}
      </span>
      <h2 className="mt-5 text-[28px] font-medium tracking-tight md:text-[32px]">{title}</h2>
    </div>
  )
}

export default function LearnPage() {
  return (
    <main className="mx-auto w-[90%] max-w-[1440px] pt-10 md:pt-16">
      <JsonLd data={jsonLd} />
      {/* Positioned against the page shell; fades out so text stays readable. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] opacity-25 [mask-image:linear-gradient(to_bottom,#000_25%,transparent_95%)]"
      >
        <ShapeWaves className="h-full w-full" />
      </div>

      {/* Editorial hero: text on the left, visual and numbers on the right. */}
      <section className="grid items-center gap-12 pb-20 md:pb-32 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className={eyebrow}>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Mentoring and courses in Hisar
          </p>
          <h1 className="mt-6 max-w-[900px] !text-[44px] font-medium leading-[1.02] tracking-tight md:!text-[80px]">
            <RevealWords text="Learn web and app development with real mentoring" />
          </h1>
          <p className="mt-8 max-w-[640px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
            I am a full-stack developer with 7 years of experience, and I handle
            the classes and mentoring at Innovaft in Hisar. I have trained 50+
            students, and 10 of them have been placed in jobs. Whether you are
            starting from zero or changing direction, the goal is a clear path and
            real projects you can show.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Magnet>
              <Link
                href={contactHref('learning')}
                className="btn-fill inline-block rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg"
              >
                Ask about a course
              </Link>
            </Magnet>
          </div>
        </div>

        <Reveal>
          <div className="grid gap-3 md:gap-4">
            <div className={`${card} overflow-hidden p-6`}>
              <LottiePlayer src="/lottie/growth-bars.json" staticFrame={119} className="mx-auto aspect-square w-full max-w-[360px]" />
            </div>
            <dl className="grid grid-cols-3 gap-3 text-center md:gap-4">
              {[
                { to: 7, suffix: '', label: 'years of experience' },
                { to: 50, suffix: '+', label: 'students trained' },
                { to: 10, suffix: '', label: 'placed in jobs' },
              ].map((stat) => (
                <div key={stat.label} className={`${card} flex flex-col px-2 py-5 md:p-6`}>
                  <dt className="order-2 mt-2 text-[12px] leading-snug text-muted md:text-[14px]">
                    {stat.label}
                  </dt>
                  <dd className={`${monaSans.className} text-[34px] font-light leading-none text-accent md:text-[48px]`}>
                    <CountUp to={stat.to} suffix={stat.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      <section className={sectionGrid}>
        <SectionLabel n="01" title="Courses" />
        <Reveal>
          <ul className="grid gap-5 sm:grid-cols-2">
            {courses.map((course) => (
              <li key={course.slug}>
                <SpotlightCard className={`${card} h-full p-6 md:p-7`}>
                  {(() => {
                    const Icon = COURSE_ICONS[course.slug]
                    return Icon ? <IconBadge icon={Icon} /> : null
                  })()}
                  <h3 className={`${display} mt-6 text-[21px]`}>{course.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">
                    {course.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {course.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-full border border-fg/15 px-3 py-1 text-[13px] text-fg-soft"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-muted">
            Ask for the current syllabus, schedule and fees for each course.
          </p>
        </Reveal>
      </section>

      <section className={sectionGrid}>
        <SectionLabel n="02" title="How learning works" />
        <Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <div className={`${card} p-6 md:p-8`}>
              <ul className="space-y-4 text-[15px] text-fg-soft">
                {[
                  'In-person classes in Hisar, with online support',
                  'Hands-on projects, not just theory',
                  'Mentor support when you get stuck',
                  'Job assistance: resume building, LinkedIn, mock interviews and a portfolio',
                  'A completion certificate',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-6 md:p-8`}>
              <h2 className={`${display} text-[22px] md:text-[26px]`}>Not sure what to do next?</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-fg-soft">
                Many people come after school or college without a clear path. You
                do not need to decide before you talk to us. Come to a free first
                class, sit with the mentors and ask every question. And if you have
                started something and are finding it hard, we will help you work
                out whether to change the pace or the direction. No pressure.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={sectionGrid}>
        <SectionLabel n="03" title="Questions" />
        <Reveal>
          <dl className="grid gap-5 sm:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.q} className={`${card} p-6 md:p-7`}>
                <dt className={`${display} text-[18px] md:text-[20px]`}>{faq.q}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-fg-soft">
                  {faq.a}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className={sectionGrid}>
        <SectionLabel n="04" title="Visit or get in touch" />
        <Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            <div className={`${card} flex flex-col p-6 md:p-8`}>
              <p className="text-[16px] leading-relaxed text-fg-soft">
                {HISAR_OFFICE.name}, {HISAR_OFFICE.address}
              </p>
              <p className="mt-1 text-[16px] text-fg-soft">{HISAR_OFFICE.hours}</p>
              <div className="mt-auto flex flex-wrap gap-4 pt-8">
                <Link
                  href={contactHref('learning')}
                  className="btn-fill rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg"
                >
                  Send an enquiry
                </Link>
              </div>
            </div>
            <div className={`${card} p-6 md:p-8`}>
              <h2 className={`${display} text-[22px] md:text-[26px]`}>Find a course near you</h2>
              <ul className="mt-5 space-y-4 text-[15px]">
                <li>
                  <Link href="/learn/hisar" className="group inline-flex items-start gap-2">
                    <span className="link-slide">Web development and coding courses in Hisar</span>
                    <ArrowUpRight size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
                <li>
                  <Link href="/learn/haryana" className="group inline-flex items-start gap-2">
                    <span className="link-slide">Learn web development from Hansi, Bhiwani, Rohtak and across Haryana</span>
                    <ArrowUpRight size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      <ProjectStrip title="Products I have built and teach from" categories={['Education']} />

      <InnovaftBand className="mt-16" />
    </main>
  )
}
