import type { Metadata } from 'next'
import Image from 'next/image'
import { pageMeta } from '../lib/seo'
import { serviceCover } from '../lib/serviceMedia'
import Marquee from '../components/effects/Marquee'
import RotatingWords from '../components/effects/RotatingWords'
import PageBackdrop from '../components/PageBackdrop'
import RevealWords from '../components/effects/RevealWords'
import Reveal from '../components/Reveal'
import ServiceCard from '../components/ServiceCard'
import { JsonLd, itemListJsonLd } from '../lib/jsonLd'
import { services } from '../lib/services'
import { SITE } from '../lib/site'
import Showreel from '../home-sections/Showreel'
import { getProjects } from '../lib/projects'
import { STACK } from '../lib/stack'

export const metadata: Metadata = pageMeta({
  title: 'Services',
  description:
    'Figma to Next.js, SaaS dashboards, full-stack web apps, React Native apps, CRM and e-commerce software, and AI-built app cleanup by a full-stack developer.',
  path: '/services',
})

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Services',
      item: `${SITE.url}/services`,
    },
  ],
}

const EYEBROW = 'flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted'

export default function ServicesPage() {
  return (
    <main className="relative">
      <JsonLd data={breadcrumb} />
      <JsonLd data={itemListJsonLd(services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })))} />
      <PageBackdrop />
      <div className="pointer-events-none absolute -top-10 right-0 -z-10 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px]" />

      <section className="mx-auto w-[90%] max-w-[1440px] pb-16 pt-16 md:pb-24 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-8">
            <p className={`${EYEBROW} mb-6`}><span className="h-1.5 w-1.5 rounded-full bg-accent" />Services</p>
            <h1 className="text-[44px] font-medium leading-[1.02] tracking-tight md:text-[80px]">
              <RevealWords text="Web and mobile development services" />
            </h1>
          </div>
          <p className="text-[16px] text-fg-soft md:text-[18px] lg:col-span-4 lg:border-l lg:border-fg/10 lg:pl-8">
            Using Next.js, React and React Native, I design, build and fix{' '}
            <RotatingWords
              wordClassName="shiny-text font-semibold"
              words={['websites', 'web apps', 'mobile apps', 'dashboards', 'online stores', 'AI-built apps']}
            />
            <br />
            Pick a service to see what is included and how I work.
          </p>
        </div>

        {/* Real project screens so the page leads with work, not text */}
        <div className="mt-14 grid grid-cols-3 gap-3 md:mt-20 md:gap-6" aria-hidden="true">
          {['figma-to-nextjs', 'saas-dashboard-development', 'ecommerce-app-development'].map((slug, i) => {
            const cover = serviceCover(slug)
            return cover ? (
              <div
                key={slug}
                className={`img-zoom overflow-hidden rounded-2xl border border-fg/10 bg-surface-2 shadow-2xl md:rounded-[28px] ${
                  i === 1 ? 'md:-translate-y-6' : 'md:translate-y-4'
                }`}
              >
                <Image src={cover} alt="" sizes="(max-width: 768px) 33vw, 30vw" className="aspect-[4/3] w-full object-cover object-top" />
              </div>
            ) : null
          })}
        </div>
      </section>

      <div className="border-y border-fg/10 py-6">
        <Marquee
          items={STACK.map((tech) => (
            <span key={tech} className="rounded-full border border-fg/15 px-4 py-2 text-[14px] text-fg-soft">
              {tech}
            </span>
          ))}
        />
      </div>

      <section className="mx-auto grid w-[90%] max-w-[1440px] gap-10 py-20 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className={EYEBROW}><span className="h-1.5 w-1.5 rounded-full bg-accent" />01 / Services</p>
            <p className="mt-4 text-[56px] font-medium leading-none tracking-tight text-fg/15 md:text-[96px]">01</p>
          </div>
        </div>
        <ul className="grid gap-6 md:grid-cols-2 lg:col-span-9">
          {services.map((service, index) => (
            <li key={service.slug} className={index % 5 === 0 ? 'md:col-span-2' : ''}>
              <Reveal delay={(index % 2) * 80} className="h-full">
                <ServiceCard
                  as="h2"
                  slug={service.slug}
                  title={service.title}
                  tagline={service.tagline}
                  image={serviceCover(service.slug)}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid w-[90%] max-w-[1440px] gap-10 pb-20 md:pb-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-3">
          <p className={EYEBROW}><span className="h-1.5 w-1.5 rounded-full bg-accent" />02 / Work</p>
        </div>
        <div className="lg:col-span-9 [&>section]:bg-transparent">
          <Showreel projects={getProjects().slice(0, 16)} />
        </div>
      </section>
    </main>
  )
}
