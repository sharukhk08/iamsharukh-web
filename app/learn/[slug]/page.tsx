import type { Metadata } from 'next'
import ProjectStrip from '../../components/ProjectStrip'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import InnovaftBand from '../../components/InnovaftBand'
import LottiePlayer from '../../components/LottiePlayer'
import PageBackdrop from '../../components/PageBackdrop'
import ShareButtons from '../../components/ShareButtons'
import Reveal from '../../components/Reveal'
import RevealWords from '../../components/effects/RevealWords'
import { monaSans } from '../../fonts/monaSans'
import { contactHref } from '../../lib/contact'
import { courses } from '../../lib/courses'
import { JsonLd } from '../../lib/jsonLd'
import { getLearnPage, learnPages } from '../../lib/learnPages'
import { HISAR_OFFICE } from '../../lib/locations'
import { pageMeta } from '../../lib/seo'
import { SITE } from '../../lib/site'

type PageProps = { params: Promise<{ slug: string }> }

// Shared design tokens for this page's editorial layout.
const display = `${monaSans.className} font-medium tracking-tight`
const card = 'card-lift rounded-3xl border border-fg/10 bg-secondary'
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

export const dynamicParams = false

export function generateStaticParams() {
  return learnPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getLearnPage(slug)
  if (!page) return {}
  return pageMeta({
    ownImage: true,
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/learn/${page.slug}`,
  })
}

export default async function LearnLocationPage({ params }: PageProps) {
  const { slug } = await params
  const page = getLearnPage(slug)
  if (!page) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE.url}/learn/${page.slug}#page`,
        url: `${SITE.url}/learn/${page.slug}`,
        name: page.metaTitle,
        description: page.metaDescription,
        about: { '@id': `${SITE.url}/#innovaft` },
        isPartOf: { '@id': `${SITE.url}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: 'Learn', item: `${SITE.url}/learn` },
          { '@type': 'ListItem', position: 3, name: page.metaTitle, item: `${SITE.url}/learn/${page.slug}` },
        ],
      },
    ],
  }
  const others = learnPages.filter((item) => item.slug !== page.slug)
  const n = (index: number) => String(index + 1).padStart(2, '0')

  return (
    <main className="mx-auto w-[90%] max-w-[1440px] pt-10 md:pt-16">
      <JsonLd data={jsonLd} />
      <PageBackdrop />

      {/* Editorial hero: text on the left, a visual card on the right. */}
      <section className="grid items-center gap-12 pb-20 md:pb-32 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <Link href="/learn" className="link-slide font-semibold uppercase tracking-[0.18em] text-fg">
              Learn
            </Link>{' '}
            / {page.metaTitle}
          </p>
          <h1 className="mt-6 !text-[44px] font-medium leading-[1.02] tracking-tight md:!text-[80px]">
            <RevealWords text={page.h1} />
          </h1>
          <p className="mt-8 max-w-[680px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">{page.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={contactHref('learning')}
              className="btn-fill rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg"
            >
              Book a free first class
            </Link>
            <Link
              href="/learn"
              className="btn-fill rounded-full border border-fg/30 px-6 py-3 text-[14px] font-medium"
            >
              See all courses
            </Link>
          </div>
        </div>
        <Reveal>
          <div className={`${card} overflow-hidden p-6`}>
            <LottiePlayer src="/lottie/growth-bars.json" staticFrame={119} className="mx-auto aspect-square w-full max-w-[400px]" />
          </div>
        </Reveal>
      </section>

      {page.sections.map((section, index) => (
        <section key={section.heading} className={sectionGrid}>
          <SectionLabel n={n(index)} title={section.heading} />
          <Reveal>
            <div className="max-w-[760px] space-y-5 text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </section>
      ))}

      <section className="border-t border-fg/10 py-20 md:py-32">
        <Reveal>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.slug} className={`${card} p-6 md:p-7`}>
                <h3 className={`${display} text-[20px]`}>{course.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{course.summary}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className={sectionGrid}>
        <SectionLabel n={n(page.sections.length)} title="Questions" />
        <Reveal>
          <dl className="grid gap-5 sm:grid-cols-2">
            {page.faqs.map((faq) => (
              <div key={faq.q} className={`${card} p-6 md:p-7`}>
                <dt className={`${display} text-[18px] md:text-[20px]`}>{faq.q}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-fg-soft">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className={sectionGrid}>
        <SectionLabel n={n(page.sections.length + 1)} title="Visit or get in touch" />
        <Reveal>
          <div className={`${card} p-6 sm:p-8 md:p-10`}>
            <p className="text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
              {HISAR_OFFICE.name}, {HISAR_OFFICE.address}. {HISAR_OFFICE.hours}.
            </p>
            <Link
              href={contactHref('learning')}
              className="btn-fill mt-8 inline-block rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg"
            >
              Send an enquiry
            </Link>
          </div>
          <ShareButtons url={`${SITE.url}/learn/${page.slug}`} title={page.metaTitle} text={page.metaDescription} />
        </Reveal>
      </section>

      <InnovaftBand />

      <section className="mt-16 md:mt-20">
        <h2 className={`${display} text-[22px] md:text-[26px]`}>More</h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {others.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/learn/${item.slug}`}
                className="btn-fill inline-block rounded-full border border-fg/30 px-5 py-2.5 text-[14px] font-medium"
              >
                {item.metaTitle}
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ProjectStrip title="Products I have built and teach from" categories={['Education']} />
    </main>
  )
}
