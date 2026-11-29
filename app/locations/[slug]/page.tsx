import type { Metadata } from 'next'
import ProjectStrip from '../../components/ProjectStrip'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { notFound } from 'next/navigation'
import { MapPin } from 'lucide-react'
import IconBadge from '../../components/IconBadge'
import Magnet from '../../components/effects/Magnet'
import RevealWords from '../../components/effects/RevealWords'
import Reveal from '../../components/Reveal'
import ServiceCard from '../../components/ServiceCard'
import ProjectReel from '../../components/ProjectReel'
import { BOOKING_URL, contactHref } from '../../lib/contact'
import { JsonLd } from '../../lib/jsonLd'
import {
  HISAR_OFFICE,
  getLocation,
  locations,
} from '../../lib/locations'
import { getService } from '../../lib/services'
import { serviceCover } from '../../lib/serviceMedia'
import { pageMeta } from '../../lib/seo'
import { SITE } from '../../lib/site'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const location = getLocation(slug)
  if (!location) return {}

  return pageMeta({
    ownImage: true,
    title: location.shortTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
  })
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params
  const location = getLocation(slug)
  if (!location) notFound()

  const url = `${SITE.url}/locations/${location.slug}`
  const featured = location.featuredServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service) => service !== undefined)
  const related = location.related
    .map((relatedSlug) => getLocation(relatedSlug))
    .filter((item) => item !== undefined)

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${SITE.name} - Web & App Development`,
    description: location.metaDescription,
    url,
    provider: { '@id': `${SITE.url}/#person` },
    address: {
      '@type': 'PostalAddress',
      ...(location.slug === 'hisar' ? { streetAddress: HISAR_OFFICE.street, postalCode: HISAR_OFFICE.postalCode } : {}),
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    // Full local business details only where they are true: the Hisar page.
    ...(location.slug === 'hisar'
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: HISAR_OFFICE.latitude,
            longitude: HISAR_OFFICE.longitude,
          },
          hasMap: HISAR_OFFICE.mapUrl,
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '09:00',
              closes: '18:00',
            },
          ],
        }
      : {}),
    areaServed:
      location.kind === 'state'
        ? { '@type': 'AdministrativeArea', name: 'Haryana, India' }
        : { '@type': 'City', name: `${location.name}, Haryana, India` },
  }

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
      {
        '@type': 'ListItem',
        position: 3,
        name: location.shortTitle,
        item: url,
      },
    ],
  }

  return (
    <main className="relative overflow-hidden">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumb} />
      <div className="pointer-events-none absolute -top-24 left-0 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px]" />

      <section className="relative mx-auto w-[94%] max-w-[1600px] pt-6 md:pt-10">
        <div className="relative overflow-hidden rounded-[28px] border border-fg/10 bg-secondary px-5 pb-12 pt-8 md:rounded-[36px] md:px-12 md:pb-16 md:pt-12">
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
          <p className="relative text-[14px] text-fg-soft">
            <Link href="/locations" className="link-slide">
              Locations
            </Link>{' '}
            / {location.name}
          </p>
          <div className="relative mt-8 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-4 py-1.5 text-[13px] text-fg-soft">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                Taking projects in {location.name}
              </p>
              <h1 className="mt-6 max-w-[900px] !text-[44px] font-medium leading-[1.02] tracking-tight md:!text-[84px]">
                <RevealWords text={location.h1} />
              </h1>
              <p className="mt-8 max-w-[640px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
                {location.intro}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Magnet>
                  <Link
                    href={contactHref()}
                    className="btn-fill inline-flex items-center gap-3 rounded-full border border-fg bg-fg py-3.5 pl-6 pr-5 text-[15px] font-medium text-onfg"
                  >
                    Tell me about your project <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </Magnet>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fill rounded-full border border-fg/30 px-6 py-3.5 text-[15px] font-medium text-fg"
                >
                  Book a free 30-minute call
                </a>
              </div>
              <dl className="mt-12 grid max-w-[520px] grid-cols-3 gap-4 border-t border-fg/10 pt-6">
                {[
                  ['45+', 'Projects shipped'],
                  ['7', 'Years building'],
                  ['50+', 'Students trained'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dd className="text-[26px] font-semibold leading-none md:text-[32px]">{value}</dd>
                    <dt className="mt-2 text-[13px] text-muted">{label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative">
              <ProjectReel offset={3} />
              <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl border border-fg/10 bg-primary/90 p-3 pr-5 shadow-2xl backdrop-blur md:-left-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white shadow-lg shadow-accent/30">
                  <MapPin size={22} aria-hidden="true" />
                </span>
                <span className="text-[14px] leading-snug">
                  <span className="block font-semibold">{location.name}</span>
                  <span className="text-muted">Clients worldwide</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="border-t border-fg/10">
          <div className="mx-auto grid w-[90%] max-w-[1440px] gap-10 py-20 md:py-32 lg:grid-cols-[0.35fr_0.65fr]">
            <div>
              <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            01  Local focus
          </p>
              <h2 className="mt-6 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">
                Working with clients in {location.name}
              </h2>
            </div>
            <div className="max-w-[800px] space-y-5 text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
              {location.working.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="border-t border-fg/10">
          <div className="mx-auto grid w-[90%] max-w-[1440px] gap-10 py-20 md:py-32 lg:grid-cols-[0.35fr_0.65fr]">
            <div>
              <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            02  Services
          </p>
              <h2 className="mt-6 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">
                What I can build for you
              </h2>
              <p className="mt-8 text-[14px]">
                <Link href="/services" className="link-slide">
                  See all services
                </Link>
              </p>
            </div>
            <ul className="grid gap-6 md:grid-cols-6">
              {featured.map((service, i) => (
                <li
                  key={service.slug}
                  className={`card-lift ${i % 4 === 0 || i % 4 === 3 ? 'md:col-span-4' : 'md:col-span-2'} ${i % 4 === 1 || i % 4 === 2 ? 'md:col-span-2' : ''}`}
                >
                  <ServiceCard
                    slug={service.slug}
                    title={service.title}
                    tagline={service.tagline}
                    image={serviceCover(service.slug)}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {location.slug === 'hisar' && (
        <section className="mx-auto w-[90%] max-w-[1440px] pb-20 md:pb-32">
          <div className="rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-12">
            <h2 className="text-[26px] font-medium tracking-tight md:text-[34px]">Meet in Hisar</h2>
            <p className="mt-4 text-[15px] text-fg-soft">
              {HISAR_OFFICE.name}, {HISAR_OFFICE.address}
            </p>
            <p className="mt-1 text-[15px] text-fg-soft">
              {HISAR_OFFICE.hours}
            </p>
          </div>
        </section>
      )}

      <Reveal>
        <section className="border-t border-fg/10">
          <div className="mx-auto grid w-[90%] max-w-[1440px] gap-10 py-20 md:py-32 lg:grid-cols-[0.35fr_0.65fr]">
            <div>
              <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            03  FAQ
          </p>
              <h2 className="mt-6 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">Questions</h2>
            </div>
            <dl className="divide-y divide-fg/10 border-y border-fg/10">
              {location.faqs.map((faq) => (
                <div key={faq.q} className="py-6">
                  <dt className="text-[18px] font-semibold">{faq.q}</dt>
                  <dd className="mt-2 max-w-[760px] text-[15px] leading-relaxed text-fg-soft">
                    {faq.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto w-[90%] max-w-[1440px] pb-20 md:pb-32">
          <div className="relative overflow-hidden rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full bg-accent/15 blur-[120px]" />
            <div className="relative">
              <h2 className="max-w-[800px] text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">
                Ready to talk about your project?
              </h2>
              <p className="mt-5 max-w-[600px] text-[16px] text-fg-soft md:text-[18px]">
                Tell me what you need and I will reply with next steps.
              </p>
              <Link
                href={contactHref()}
                className="mt-8 inline-block rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg transition-colors hover:bg-transparent hover:text-fg"
              >
                Send an enquiry
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto w-[90%] max-w-[1440px] pb-20 md:pb-32">
          <h2 className="text-[22px] font-medium tracking-tight">Other locations</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/locations/${item.slug}`}
                  className="btn-fill inline-block rounded-full border border-fg/30 px-6 py-3 text-[14px]"
                >
                  {item.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
      <ProjectStrip title="Work for clients near and far" />
    </main>
  )
}
