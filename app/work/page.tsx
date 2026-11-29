import type { Metadata } from 'next'
import { pageMeta } from '../lib/seo'
import RevealWords from '../components/effects/RevealWords'
import PageBackdrop from '../components/PageBackdrop'
import WorkGrid from './WorkGrid'
import { getProjects } from '../lib/projects'
import { JsonLd, itemListJsonLd } from '../lib/jsonLd'
import { SITE } from '../lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Work',
  description:
    'Selected projects by Sharukh Khan: SaaS products, AI tools, agency, education and finance websites, built with Next.js, React and Node.js.',
  path: '/work',
})

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE.url}/work` },
  ],
}

export default function WorkPage() {
  return (
    <main className="relative overflow-hidden">
      <JsonLd data={breadcrumb} />
      <JsonLd data={itemListJsonLd(getProjects().map((project) => ({ name: project.name, path: `/work/${project.slug}` })))} />
      <PageBackdrop />
      <div className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px]" />
      <div className="relative mx-auto w-[90%] max-w-[1440px] pb-20 pt-16 md:pb-32 md:pt-24">
        <div className="grid gap-8 border-b border-fg/10 pb-12 md:grid-cols-[1.2fr_1fr] md:items-end md:pb-16">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Portfolio
            </p>
            <h1 className="mt-6 text-[44px] font-medium leading-[1.02] tracking-tight md:text-[80px]">
              <RevealWords text="Selected work" />
            </h1>
          </div>
          <p className="max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
            Websites, SaaS products and AI tools built with Next.js, React and Node.js. More work from my
            company is on the{' '}
            <a
              href={`${SITE.company.url}/portfolio`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-slide"
            >
              Innovaft portfolio
            </a>
            .
          </p>
        </div>

        <WorkGrid projects={getProjects()} />
      </div>
    </main>
  )
}
