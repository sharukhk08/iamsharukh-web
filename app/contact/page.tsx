import type { Metadata } from 'next'
import { pageMeta } from '../lib/seo'
import { ArrowUpRight, CalendarDays, Mail, MapPin } from 'lucide-react'
import ContactForm from '../contact-section/ContactForm'
import { monaSans } from '../fonts/monaSans'
import RevealWords from '../components/effects/RevealWords'
import PageBackdrop from '../components/PageBackdrop'
import ProcessTrace from '../components/effects/ProcessTrace'
import RevealEmail from '../components/RevealEmail'
import SocialLinks from '../components/SocialLinks'
import { BOOKING_URL } from '../lib/contact'
import { JsonLd } from '../lib/jsonLd'
import { HISAR_OFFICE } from '../lib/locations'
import { SITE } from '../lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Contact',
  description:
    'Contact Sharukh Khan about a web or app project, or about learning with Innovaft. Send an enquiry, book a free call or send an email.',
  path: '/contact',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      name: 'Contact Sharukh Khan',
      url: `${SITE.url}/contact`,
      about: { '@id': `${SITE.url}/#person` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Contact',
          item: `${SITE.url}/contact`,
        },
      ],
    },
  ],
}

const ways = [
  {
    icon: CalendarDays,
    title: 'Book a free call',
    text: '30 minutes to talk through your project.',
    href: BOOKING_URL,
    label: 'Open calendar',
    external: true,
  },
]

const card = 'card-lift rounded-3xl border border-fg/10 bg-secondary p-6'
const iconWrap = 'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/30'

export default function ContactPage() {
  return (
    <main className="mx-auto w-[90%] max-w-[1440px] pt-10 md:pt-16">
      <JsonLd data={jsonLd} />
      <PageBackdrop />

      {/* Editorial hero: text on the left, the other ways to reach me on the right. */}
      <section className="grid items-center gap-12 pb-20 md:pb-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Start a project or ask a question
          </p>
          <h1 className="mt-6 !text-[44px] font-medium leading-[1.02] tracking-tight md:!text-[80px]">
            <RevealWords text="Contact" />
          </h1>
          <p className="mt-8 max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
            Have a project, or want to learn? Answer a few quick questions and I
            will reply with next steps. You can also use any of the options on the
            right.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {ways.map(({ icon: Icon, title, text, href, label, external }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`${card} group flex flex-col`}
            >
              <span className={iconWrap}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <span className="mt-8 block text-[18px] font-semibold">{title}</span>
              <span className="mt-1 block break-words text-[14px] text-muted">
                {text}
              </span>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-medium text-accent">
                <span className="link-slide group-hover:[background-size:100%_1.5px]">{label}</span>
                <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}

          <div className={`${card} flex flex-col`}>
            <span className={iconWrap}>
              <Mail size={22} aria-hidden="true" />
            </span>
            <span className="mt-8 block text-[18px] font-semibold">Email</span>
            <span className="mt-1 block text-[14px] text-muted">
              The form above is the fastest way to reach me.
            </span>
            <RevealEmail className="mt-auto block pt-4 text-[13px]" />
          </div>

          <div className={`${card} flex flex-col`}>
            <span className={iconWrap}>
              <MapPin size={22} aria-hidden="true" />
            </span>
            <span className="mt-8 block text-[18px] font-semibold">Visit in Hisar</span>
            <span className="mt-1 block text-[14px] text-muted">
              {HISAR_OFFICE.name}, {HISAR_OFFICE.address}
            </span>
            <span className="mt-1 block text-[14px] text-muted">
              {HISAR_OFFICE.hours}
            </span>
          </div>

          <div className={`${card} flex flex-col`}>
            <p className="text-[18px] font-semibold">Find me online</p>
            <SocialLinks className="mt-auto pt-4" />
          </div>
        </div>
      </section>

      {/* 01: the enquiry form, with what happens next on the left. */}
      <section
        aria-labelledby="enquiry-title"
        className="grid gap-10 border-t border-fg/10 py-20 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16"
      >
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className={`${monaSans.className} block text-[44px] font-light leading-none text-accent md:text-[56px]`}>
            01
          </span>
          <h2 id="enquiry-title" className="mt-5 text-[28px] font-medium tracking-tight md:text-[32px]">
            Send an enquiry
          </h2>
          <div className="mt-8">
            <ProcessTrace
              title="What happens after you send this"
              steps={[
                'I read your message',
                'I reply with questions or next steps',
                'We agree the scope and a plan',
                'I build and keep you updated',
                'Launch, handover and support',
              ]}
            />
          </div>
        </div>
        {/* No hover lift on the form card: it would move while people type. */}
        <div className="rounded-3xl border border-fg/10 bg-secondary p-5 sm:p-8 md:p-10">
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
