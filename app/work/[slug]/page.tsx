import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Reveal from '../../components/Reveal'
import ShareButtons from '../../components/ShareButtons'
import { BOOKING_URL, contactHref } from '../../lib/contact'
import { getProject, getProjects, hasFullDetails } from '../../lib/projects'
import { JsonLd } from '../../lib/jsonLd'
import { pageMeta } from '../../lib/seo'
import { SITE } from '../../lib/site'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map((study) => ({ slug: study.slug }))
}

// Keep meta descriptions short enough for Google to show in full.
const metaDescription = (text: string, max = 155) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max).replace(/\s+\S*$/, '')
  return `${cut}...`
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = getProject(slug)
  if (!study) return {}

  return {
    ...pageMeta({
      ownImage: true,
      title: `${study.name} case study`,
      description: metaDescription(study.summary),
      path: `/work/${study.slug}`,
    }),
    // Pages without a confirmed challenge, solution and outcome stay out of Google.
    robots: hasFullDetails(study) ? undefined : { index: false, follow: true },
  }
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const study = getProject(slug)
  if (!study) notFound()

  const url = `${SITE.url}/work/${study.slug}`
  const work = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: study.name,
    description: study.summary,
    url,
    creator: { '@id': `${SITE.url}/#person` },
    keywords: study.technologies.join(', '),
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE.url}/work` },
      { '@type': 'ListItem', position: 3, name: study.name, item: url },
    ],
  }

  // Same category first, then the rest, so every page links on to three more projects.
  const others = getProjects().filter((p) => p.slug !== study.slug)
  const related = [
    ...others.filter((p) => p.category && p.category === study.category),
    ...others.filter((p) => !p.category || p.category !== study.category),
  ].slice(0, 3)

  const sections = [
    ['The challenge', study.challenge],
    ['What I built', study.solution],
    ['The outcome', study.outcome],
  ] as const

  const eyebrow = 'flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted'
  const btnSolid =
    'rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg transition-colors hover:bg-transparent hover:text-fg'
  const btnOutline = 'btn-fill rounded-full border border-fg/30 px-6 py-3 text-[14px] font-medium'

  return (
    <main className="relative overflow-hidden">
      <JsonLd data={work} />
      <JsonLd data={breadcrumb} />
      <div className="pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-accent/15 blur-[120px]" />

      <section className="relative mx-auto w-[90%] max-w-[1440px] pb-12 pt-14 md:pb-20 md:pt-24">
        <p className="text-[14px] text-fg-soft">
          <Link href="/work" className="link-slide">
            Work
          </Link>{' '}
          / {study.name}
        </p>
        {study.category && (
          <p className={`mt-10 ${eyebrow}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {study.category}
          </p>
        )}
        <h1 className="mt-6 max-w-[1100px] text-[44px] font-medium leading-[1.02] tracking-tight md:text-[80px]">
          {study.name}
        </h1>
        <p className="mt-6 max-w-[760px] text-[18px] leading-relaxed text-fg-soft md:text-[20px]">
          {study.summary}
        </p>

        <dl className="mt-12 grid border-y border-fg/10 md:grid-cols-[1fr_2fr_1fr] md:divide-x md:divide-fg/10">
          {study.category && (
            <div className="py-6 md:pr-8">
              <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">Category</dt>
              <dd className="mt-2 text-[16px]">{study.category}</dd>
            </div>
          )}
          <div className="border-t border-fg/10 py-6 md:border-t-0 md:px-8">
            <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">Stack</dt>
            <dd className="mt-3">
              <ul className="flex flex-wrap gap-2">
                {study.technologies.map((tech) => (
                  <li key={tech} className="rounded-full border border-fg/15 px-4 py-1.5 text-[14px]">
                    {tech}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          {(study.liveUrl || study.repoUrl) && (
            <div className="border-t border-fg/10 py-6 md:border-t-0 md:pl-8">
              <dt className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">Live site</dt>
              <dd className="mt-3 flex flex-wrap gap-3">
                {study.liveUrl && (
                  <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className={btnSolid}>
                    View live site
                  </a>
                )}
                {study.repoUrl && (
                  <a href={study.repoUrl} target="_blank" rel="noopener noreferrer" className={btnOutline}>
                    View code
                  </a>
                )}
              </dd>
            </div>
          )}
        </dl>
      </section>

      <div className="mx-auto w-[90%] max-w-[1440px]">
        <Reveal>
          <div className="overflow-hidden rounded-[28px] border border-fg/10 bg-secondary shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-2 border-b border-fg/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-fg/15" />
              <span className="h-3 w-3 rounded-full bg-fg/15" />
              <span className="h-3 w-3 rounded-full bg-fg/15" />
              {study.liveUrl && (
                <span className="ml-3 truncate rounded-md bg-surface-2 px-3 py-1 text-[12px] text-muted">
                  {study.liveUrl.replace(/^https:\/\//, '')}
                </span>
              )}
            </div>
            <Image
              src={study.cover}
              alt={`${study.name} screenshot`}
              className="w-full"
              sizes="(max-width: 1440px) 90vw, 1440px"
              priority
            />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto w-[90%] max-w-[1440px] py-20 md:py-32">
        {sections.map(
          ([heading, text], i) =>
            text && (
              <Reveal key={heading}>
                <section className="grid gap-6 border-t border-fg/10 py-10 md:grid-cols-[1fr_2fr] md:gap-16 md:py-14">
                  <div>
                    <p className={eyebrow}>
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h2 className="mt-4 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">
                      {heading}
                    </h2>
                  </div>
                  <p className="max-w-[760px] text-[17px] leading-relaxed text-fg-soft md:text-[20px]">{text}</p>
                </section>
              </Reveal>
            ),
        )}
      </div>

      {study.shots.length > 0 && (
        <div className="mx-auto w-[90%] max-w-[1440px] pb-20 md:pb-32">
          <Reveal>
            <ul className="grid gap-6 md:grid-cols-2">
              {study.shots.map((shot, index) => (
                <li key={shot.src} className="img-zoom overflow-hidden rounded-[28px] border border-fg/10 bg-secondary">
                  <Image
                    src={shot}
                    alt={`${study.name} screenshot ${index + 2}`}
                    className="w-full"
                    sizes="(max-width: 768px) 90vw, 700px"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      )}

      {related.length > 0 && (
        <section className="border-t border-fg/10 py-20 md:py-32">
          <div className="mx-auto w-[90%] max-w-[1440px]">
            <Reveal>
              <p className={eyebrow}>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Keep exploring
              </p>
              <h2 className="mt-4 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">
                More projects
              </h2>
              <ul className="mt-12 grid gap-6 sm:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/work/${item.slug}`}
                      className="group block overflow-hidden rounded-[28px] border border-fg/10 bg-secondary card-lift"
                    >
                      <div className="img-zoom overflow-hidden">
                        <Image
                          src={item.cover}
                          alt={`${item.name} screenshot`}
                          className="aspect-[16/10] w-full object-cover object-top"
                          sizes="(max-width: 640px) 90vw, 440px"
                        />
                      </div>
                      <p className="p-6 text-[20px] font-medium tracking-tight">{item.name}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      <div className="mx-auto w-[90%] max-w-[1440px]">
        <ShareButtons url={url} title={study.name} text={study.summary} />
      </div>

      <div className="mx-auto w-[90%] max-w-[1440px] pb-20 pt-16 md:pb-32">
        <Reveal>
          <section className="relative overflow-hidden rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-accent/15 blur-[120px]" />
            <h2 className="relative max-w-[700px] text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">
              Want something like this?
            </h2>
            <p className="relative mt-4 max-w-[600px] text-[16px] text-fg-soft md:text-[18px]">
              Tell me about your project and I will reply with next steps.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-4">
              <Link href={contactHref()} className={btnSolid}>
                Send an enquiry
              </Link>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={btnOutline}>
                Book a free 30-minute call
              </a>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  )
}
