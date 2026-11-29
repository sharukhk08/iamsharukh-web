import type { Metadata } from 'next'
import ProjectStrip from '../components/ProjectStrip'
import { pageMeta } from '../lib/seo'
import Link from 'next/link'
import Image from 'next/image'
import { getProjects } from '../lib/projects'
import { MapPin } from 'lucide-react'
import RevealWords from '../components/effects/RevealWords'
import PageBackdrop from '../components/PageBackdrop'
import SpotlightCard from '../components/effects/SpotlightCard'
import { JsonLd } from '../lib/jsonLd'
import { locations } from '../lib/locations'
import { SITE } from '../lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Locations',
  description:
    'Web and app development for clients in Hisar, Hansi, Bhiwani, Rohtak and across Haryana, plus remote clients worldwide.',
  path: '/locations',
})

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Locations',
      item: `${SITE.url}/locations`,
    },
  ],
}

export default function LocationsPage() {
  const projects = getProjects()
  return (
    <main className="relative overflow-hidden">
      <JsonLd data={breadcrumb} />
      <PageBackdrop />
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px]" />
      <div className="relative mx-auto w-[90%] max-w-[1440px] py-20 md:py-32">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Locations
            </p>
            <h1 className="mt-6 text-[44px] font-medium leading-[1.02] tracking-tight md:text-[80px]">
              <RevealWords text="Where I work" />
            </h1>
          </div>
          <p className="max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
            I am based in Hisar, Haryana, and I work with clients across Haryana and
            around the world. Most projects run online, with in-person meetings
            available in Hisar.
          </p>
        </div>

        <ul className="mt-16 grid gap-6 md:mt-24 md:grid-cols-3">
          {locations.map((location, i) => (
            <li key={location.slug} className={i === 0 ? 'md:col-span-2' : ''}>
              <SpotlightCard className="card-lift h-full rounded-[28px] border border-fg/10 bg-secondary">
                <Link
                  href={`/locations/${location.slug}`}
                  className="flex h-full flex-col"
                >
                  {projects.length > 0 && (
                    <div className="img-zoom overflow-hidden">
                      <Image
                        src={projects[i % projects.length].cover}
                        alt={`${projects[i % projects.length].name} project screenshot`}
                        className="aspect-[16/10] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between px-8 md:px-10">
                    <div className="-mt-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/30">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <span className="text-[13px] font-semibold tracking-[0.18em] text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="mt-8 px-8 md:px-10 text-[26px] font-medium leading-[1.1] tracking-tight md:text-[34px]">
                    {location.shortTitle}
                  </h2>
                  <p className="mt-4 px-8 pb-8 text-[15px] leading-relaxed text-muted md:px-10 md:pb-10">
                    {location.metaDescription}
                  </p>
                </Link>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
      <ProjectStrip title="Recent client work" />
    </main>
  )
}
