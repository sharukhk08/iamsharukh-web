import type { Metadata } from 'next'
import ProjectStrip from '../../components/ProjectStrip'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import IconBadge from '../../components/IconBadge'
import ShareButtons from '../../components/ShareButtons'
import Magnet from '../../components/effects/Magnet'
import { serviceProjects } from '../../lib/serviceMedia'
import RevealWords from '../../components/effects/RevealWords'
import SpotlightCard from '../../components/effects/SpotlightCard'
import Reveal from '../../components/Reveal'
import { PROCESS_ICONS, SERVICE_ICONS } from '../../lib/icons'
import { BOOKING_URL, contactHref } from '../../lib/contact'
import { JsonLd } from '../../lib/jsonLd'
import { getService, services } from '../../lib/services'
import { pageMeta } from '../../lib/seo'
import { SITE } from '../../lib/site'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}

  return pageMeta({
    ownImage: true,
    title: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  })
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()
  const heroShots = serviceProjects(service.slug, 3)

  const url = `${SITE.url}/services/${service.slug}`
  const others = services.filter((item) => item.slug !== service.slug)

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    url,
    serviceType: service.title,
    provider: { '@id': `${SITE.url}/#person` },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Haryana, India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
  }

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
      { '@type': 'ListItem', position: 3, name: service.title, item: url },
    ],
  }

  const EYEBROW = 'flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted'
  const Section = ({ n, label, children }: { n: string; label: string; children: React.ReactNode }) => (
    <Reveal>
      <section className="grid gap-8 border-t border-fg/10 py-20 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-3">
          <p className={EYEBROW}><span className="h-1.5 w-1.5 rounded-full bg-accent" />{n} / {label}</p>
        </div>
        <div className="lg:col-span-9">{children}</div>
      </section>
    </Reveal>
  )

  return (
    <main className="relative">
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumb} />
      <div className="pointer-events-none absolute -top-10 left-0 -z-10 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px]" />

      <div className="mx-auto w-[90%] max-w-[1440px] pt-16 md:pt-28">
        <p className={EYEBROW}>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <Link href="/services" className="link-slide">Services</Link> / {service.title}
        </p>
        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16 pb-20 md:pb-32">
          <div className="lg:col-span-6">
            <IconBadge icon={SERVICE_ICONS[service.slug] ?? PROCESS_ICONS[0]} size={26} />
            <h1 className="mt-6 text-[44px] font-medium leading-[1.02] tracking-tight md:text-[80px]">
              <RevealWords text={service.title} />
            </h1>
            <p className="mt-6 text-[18px] text-fg-soft md:text-[22px]">{service.tagline}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Magnet>
                <Link
                  href={contactHref(service.slug)}
                  className="inline-block rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg transition-colors hover:bg-transparent hover:text-fg"
                >
                  Tell me about your project
                </Link>
              </Magnet>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fill rounded-full border border-fg/30 px-6 py-3 text-[14px] font-medium text-fg"
              >
                Book a free 30-minute call
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            {/* Real project screens: a browser frame with a second screen tilted in front */}
            <div className="relative pb-10 md:pb-14" aria-hidden="true">
              <div className="img-zoom overflow-hidden rounded-[28px] border border-fg/10 bg-secondary shadow-2xl">
                <div className="flex items-center gap-1.5 border-b border-fg/10 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-fg/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-fg/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                </div>
                {service.image ? (
                  <Image src={service.image} alt="" width={1200} height={675} className="w-full" priority />
                ) : (
                  heroShots[0] && (
                    <Image
                      src={heroShots[0].cover}
                      alt=""
                      sizes="(max-width: 1024px) 90vw, 45vw"
                      className="aspect-[16/10] w-full object-cover object-top"
                      priority
                    />
                  )
                )}
              </div>
              {heroShots[1] && (
                <div className="absolute -left-4 bottom-0 w-[46%] -rotate-3 overflow-hidden rounded-2xl border border-fg/10 bg-secondary shadow-2xl md:-left-8">
                  <Image src={heroShots[1].cover} alt="" sizes="25vw" className="aspect-[4/3] w-full object-cover object-top" />
                </div>
              )}
              <span className="absolute -right-3 -top-5 flex h-16 w-16 rotate-6 items-center justify-center rounded-2xl bg-accent text-white shadow-xl shadow-accent/30 md:h-20 md:w-20">
                {(() => {
                  const HeroIcon = SERVICE_ICONS[service.slug] ?? PROCESS_ICONS[0]
                  return <HeroIcon size={32} aria-hidden="true" />
                })()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-[90%] max-w-[1440px]">
        <Section n="01" label="Overview">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <p className="text-[20px] leading-relaxed text-fg-soft md:text-[26px]">{service.summary}</p>
            {heroShots[2] && (
              <Link
                href={`/work/${heroShots[2].slug}`}
                className="card-lift group block overflow-hidden rounded-[28px] border border-fg/10 bg-secondary"
              >
                <div className="img-zoom overflow-hidden">
                  <Image
                    src={heroShots[2].cover}
                    alt={`${heroShots[2].name} screenshot`}
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <p className="flex items-center justify-between px-6 py-4 text-[14px]">
                  <span className="text-muted">Recent work</span>
                  <span className="font-medium">{heroShots[2].name}</span>
                </p>
              </Link>
            )}
          </div>
        </Section>

        <Section n="02" label="Included">
          <div className="grid gap-6 md:grid-cols-6">
            <SpotlightCard className="card-lift rounded-[28px] border border-fg/10 bg-secondary p-8 md:col-span-3 md:p-10">
              <h2 className="text-[26px] font-medium tracking-tight md:text-[34px]">Who this is for</h2>
              <ul className="mt-6 grid gap-3 text-[15px] text-fg-soft">
                {service.forWho.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl border border-fg/10 bg-primary/40 p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Check size={16} aria-hidden="true" />
                    </span>
                    <span className="pt-1">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
            <SpotlightCard className="card-lift rounded-[28px] border border-fg/10 bg-secondary p-8 md:col-span-3 md:p-10">
              <h2 className="text-[26px] font-medium tracking-tight md:text-[34px]">What you get</h2>
              <ul className="mt-6 grid gap-3 text-[15px] text-fg-soft">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-2xl border border-fg/10 bg-primary/40 p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Check size={16} aria-hidden="true" />
                    </span>
                    <span className="pt-1">{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
            <div className="relative overflow-hidden rounded-[28px] border border-fg/10 bg-secondary p-8 md:col-span-6 md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-[240px] w-[240px] rounded-full bg-accent/15 blur-[120px]" />
              <h2 className="relative text-[26px] font-medium tracking-tight md:text-[34px]">Tech stack</h2>
              <ul className="relative mt-6 flex flex-wrap gap-3">
                {service.stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-fg/15 px-5 py-2.5 text-[14px]">{tech}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section n="03" label="Process">
          <h2 className="text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">How it works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {service.process.map((step, index) => (
              <li key={step.title}>
                <SpotlightCard className="card-lift h-full rounded-[28px] border border-fg/10 bg-secondary p-7">
                  <div className="flex items-center justify-between">
                    <IconBadge icon={PROCESS_ICONS[index % PROCESS_ICONS.length]} size={20} />
                    <span className="text-[14px] text-muted">Step {index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-[22px] font-medium tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-[14px] text-fg-soft">{step.text}</p>
                </SpotlightCard>
              </li>
            ))}
          </ol>
        </Section>

        <Section n="04" label="FAQ">
          <h2 className="text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">Questions</h2>
          <dl className="mt-10 divide-y divide-fg/10 border-y border-fg/10">
            {service.faqs.map((faq) => (
              <div key={faq.q} className="grid gap-3 py-8 md:grid-cols-2 md:gap-12">
                <dt className="text-[20px] font-medium tracking-tight md:text-[24px]">{faq.q}</dt>
                <dd className="text-[16px] text-fg-soft">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Reveal>
          <section className="relative overflow-hidden rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-accent/15 blur-[120px]" />
            <h2 className="relative text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">
              Ready to talk about your project?
            </h2>
            <p className="relative mt-4 max-w-[600px] text-[16px] text-fg-soft">
              Tell me what you need and I will reply with next steps. Based in
              Hisar, Haryana, working with clients worldwide.
            </p>
            <div className="relative mt-8">
              <Magnet>
                <Link
                  href={contactHref(service.slug)}
                  className="inline-block rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg transition-colors hover:bg-transparent hover:text-fg"
                >
                  Send an enquiry
                </Link>
              </Magnet>
            </div>
          </section>
        </Reveal>

        <ShareButtons url={url} title={service.title} text={service.metaDescription} />

        <Section n="05" label="More">
          <h2 className="text-[26px] font-medium tracking-tight md:text-[34px]">Other services</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {others.map((item) => {
              const Icon = SERVICE_ICONS[item.slug]
              return (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="btn-fill inline-flex items-center gap-2 rounded-full border border-fg/30 px-5 py-2.5 text-[14px]"
                  >
                    {Icon ? <Icon size={16} aria-hidden="true" className="text-fg" /> : null}
                    {item.title}
                  </Link>
                </li>
              )
            })}
          </ul>
        </Section>
      </div>
      <ProjectStrip
        title="Projects like this"
        categories={
          ({
            'saas-dashboard-development': ['SaaS', 'Finance'],
            'ai-automation-n8n': ['AI'],
            'ai-built-app-cleanup': ['AI'],
            'claude-code-export-cleanup': ['AI'],
            'ecommerce-app-development': ['E-commerce'],
            'crm-custom-software-development': ['SaaS'],
            'figma-ui-ux-design': ['Agency', 'Website'],
            'figma-to-nextjs': ['Website', 'Agency'],
            'react-native-app-development': ['Health', 'Education'],
          } as Record<string, string[]>)[service.slug]
        }
      />
    </main>
  )
}
