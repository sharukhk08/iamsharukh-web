import type { Metadata } from 'next'
import { pageMeta } from '../lib/seo'
import Image from 'next/image'
import Link from 'next/link'
import InnovaftBand from '../components/InnovaftBand'
import Journey from '../components/Journey'
import PageBackdrop from '../components/PageBackdrop'
import RevealWords from '../components/effects/RevealWords'
import SocialLinks from '../components/SocialLinks'
import { contactHref } from '../lib/contact'
import { JsonLd, PERSON_ID } from '../lib/jsonLd'
import { services } from '../lib/services'
import { SITE } from '../lib/site'
import Showreel from '../home-sections/Showreel'
import { getProjects } from '../lib/projects'
import { STACK } from '../lib/stack'
import profile from '../../public/sharukh-image.jpeg'

export const metadata: Metadata = pageMeta({
  title: 'About Sharukh Khan',
  description:
    'Sharukh Khan is a full-stack developer in Hisar, Haryana with 7 years of experience, co-founder and CTO of Innovaft, and a mentor who has trained 50+ students.',
  path: '/about',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE.url}/about#profile`,
      url: `${SITE.url}/about`,
      name: 'About Sharukh Khan',
      mainEntity: { '@id': PERSON_ID },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE.url}/about` },
      ],
    },
  ],
}

// Who, how and why: Google's people-first guidance asks sites to say who is behind
// the content and why they can speak on it. Every claim here is one the owner confirmed.
export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      <JsonLd data={jsonLd} />
      <PageBackdrop />

      <section className="relative mx-auto w-[90%] max-w-[1440px] pb-20 pt-12 md:pb-32 md:pt-20">
        <div className="pointer-events-none absolute -right-20 top-10 h-[360px] w-[360px] rounded-full bg-accent/15 blur-[120px]" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              About
            </p>
            <h1 className="mt-6 text-[44px] font-medium leading-[1.02] tracking-tight md:text-[80px]">
              <RevealWords text="About Sharukh Khan" />
            </h1>
            <p className="mt-8 max-w-[640px] text-[18px] leading-relaxed text-fg-soft md:text-[20px]">
              I am a full-stack developer and software engineer based in Hisar, Haryana. I have 7 years of
              experience building websites, web apps, mobile apps and automations for businesses in Haryana
              and around the world, and I am co-founder and CTO of Innovaft.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="img-zoom overflow-hidden rounded-[28px] border border-fg/10 bg-secondary">
              <Image
                src={profile}
                alt="Sharukh Khan"
                priority
                sizes="(min-width: 1024px) 460px, 80vw"
                className="aspect-[4/5] w-full object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      <Journey />

      <section className="mx-auto w-[90%] max-w-[1440px] border-t border-fg/10 py-20 md:py-32">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card-lift rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-12 md:col-span-2">
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              01
            </p>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[44px]">What I do</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-fg-soft">
              I design, build and fix web and mobile products, from Figma to a launched app. I work across
              the whole stack, so one person is responsible from the first conversation to the last bug.
            </p>
            <ul className="mt-6 divide-y divide-fg/10 border-y border-fg/10 text-[15px]">
              {services.map((service) => (
                <li key={service.slug} className="py-3">
                  <Link href={`/services/${service.slug}`} className="link-slide">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-lift rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-12 md:row-span-2">
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              02
            </p>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[44px]">How I work</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-[16px] leading-relaxed text-fg-soft">
              <li>We talk through your goal, your users and your limits.</li>
              <li>I send a plan with scope and milestones before any code is written.</li>
              <li>I build in short steps and share a preview link so you can see progress.</li>
              <li>I launch, hand over the code and documentation, and stay available for fixes.</li>
            </ol>
            <p className="mt-6 text-[16px] leading-relaxed text-fg-soft">
              I tell you honestly when something is not worth building, and I only quote results I can
              show.
            </p>
          </div>
          <div className="card-lift rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-12 md:col-span-2">
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              03
            </p>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[44px]">Experience and teaching</h2>
            <ul className="mt-5 space-y-3 text-[16px] leading-relaxed text-fg-soft">
              <li>7 years working as a developer.</li>
              <li>Co-founder and CTO of Innovaft in Hisar, leading the technical side of client projects.</li>
              <li>
                Mentor and teacher at Innovaft: 50+ students trained, 10 placed in jobs.{' '}
                <Link href="/learn" className="link-slide">
                  See the courses
                </Link>
                .
              </li>
            </ul>
          </div>
          <div className="card-lift rounded-[28px] border border-fg/10 bg-secondary p-8 md:p-12 md:col-span-3">
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              04
            </p>
            <h2 className="mt-5 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[44px]">Tools I use</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {STACK.map((tech) => (
                <li key={tech} className="rounded-full border border-fg/20 px-4 py-1.5 text-[13px]">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="[&>section]:bg-transparent">
        <Showreel projects={getProjects().slice(0, 16)} />
      </div>
      <div className="mx-auto w-[90%] max-w-[1440px]"><InnovaftBand className="mt-8" /></div>

      <section className="relative mx-auto my-20 w-[90%] max-w-[1440px] overflow-hidden rounded-[28px] border border-fg/10 bg-secondary p-8 md:my-32 md:p-16">
        <div className="pointer-events-none absolute -right-10 -top-10 h-[300px] w-[300px] rounded-full bg-accent/15 blur-[120px]" />
        <div className="relative">
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Contact
          </p>
          <h2 className="mt-5 text-[34px] font-medium leading-[1.02] tracking-tight md:text-[56px]">Let&apos;s talk</h2>
          <p className="mt-5 max-w-[600px] text-[16px] text-fg-soft md:text-[18px]">
            Tell me about your project or your learning goals and I will reply with next steps.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={contactHref()}
              className="btn-fill rounded-full border border-fg/30 px-6 py-3 text-[14px] font-medium"
            >
              Send an enquiry
            </Link>
          </div>
          <SocialLinks className="mt-8" />
        </div>
      </section>
    </main>
  )
}
