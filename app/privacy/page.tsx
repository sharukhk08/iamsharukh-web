import type { Metadata } from 'next'
import { pageMeta } from '../lib/seo'
import Link from 'next/link'
import { Clock, Database, Send, ServerCog, ShieldCheck } from 'lucide-react'
import PageBackdrop from '../components/PageBackdrop'
import { monaSans } from '../fonts/monaSans'

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy',
  description:
    'How iamsharukh.com handles the information you send through the contact form and the analytics it uses.',
  path: '/privacy',
})

// Section headings, used for the numbered sections and the jump list in the hero.
const SECTIONS = [
  { id: 'collects', title: 'What this site collects', icon: Database },
  { id: 'use', title: 'How it is used', icon: Send },
  { id: 'others', title: 'Who else handles it', icon: ServerCog },
  { id: 'kept', title: 'How long it is kept', icon: Clock },
  { id: 'choices', title: 'Your choices', icon: ShieldCheck },
]

const rowClass =
  'grid scroll-mt-28 gap-4 border-t border-fg/10 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] md:gap-16 md:py-16'

// Left column of a numbered row: number and heading.
function RowLabel({ index }: { index: number }) {
  const Icon = SECTIONS[index].icon
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/30">
          <Icon size={24} aria-hidden="true" />
        </span>
        <span className={`${monaSans.className} block text-[36px] font-light leading-none text-accent md:text-[44px]`}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h2 className={`${monaSans.className} mt-4 text-[22px] font-medium tracking-tight text-fg md:text-[26px]`}>
        {SECTIONS[index].title}
      </h2>
    </div>
  )
}

// A plain-language policy for what this site actually does. It is not legal advice:
// have it checked if the business grows or handles more personal data.
export default function PrivacyPage() {
  return (
    <main className="mx-auto w-[90%] max-w-[1440px] pt-10 md:pt-16">
      <PageBackdrop />

      {/* Editorial hero: title on the left, a jump list of the sections on the right. */}
      <section className="grid items-end gap-12 pb-20 md:pb-32 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Last updated: 14 October 2026
          </p>
          <h1 className="mt-6 !text-[44px] font-medium leading-[1.02] tracking-tight md:!text-[80px]">Privacy Policy</h1>
        </div>
        <nav aria-label="Privacy Policy sections" className="card-lift rounded-3xl border border-fg/10 bg-secondary p-6 md:p-8">
          <ol className="space-y-3">
            {SECTIONS.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="group flex items-baseline gap-4 text-[15px] md:text-[16px]">
                  <span className="w-6 shrink-0 text-[13px] font-semibold text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="link-slide group-hover:[background-size:100%_1.5px]">{section.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <div className="pb-20 text-[16px] leading-relaxed text-fg-soft md:pb-32 md:text-[17px]">
        <section id="collects" className={rowClass}>
          <RowLabel index={0} />
          <p className="max-w-[760px]">
            If you use the contact form, I receive what you type: your name, email address, phone number,
            city or country, what you need, the project or learning details you add, and how you found me.
            The site also uses Google Analytics to count visits and clicks on buttons such as contact and
            booking links. It does not use your name or email for analytics.
          </p>
        </section>
        <section id="use" className={rowClass}>
          <RowLabel index={1} />
          <p className="max-w-[760px]">
            I use your enquiry only to reply to you and to discuss your project or course. I do not sell
            your information or use it for unrelated marketing. You will get an automatic reply to the
            email address you entered.
          </p>
        </section>
        <section id="others" className={rowClass}>
          <RowLabel index={2} />
          <div className="max-w-[760px]">
            <ul className="list-disc space-y-2 pl-6 marker:text-accent">
              <li>EmailJS delivers the contact form messages to my inbox.</li>
              <li>Google Analytics measures visits to this site and may set cookies.</li>
              <li>The site is hosted on Vercel.</li>
              <li>Cal.com handles bookings if you book a call.</li>
            </ul>
            <p className="mt-4">Each of these services has its own privacy policy.</p>
          </div>
        </section>
        <section id="kept" className={rowClass}>
          <RowLabel index={3} />
          <p className="max-w-[760px]">
            Enquiry emails are kept as long as needed to deal with your request and for my business
            records. You can ask me to delete them at any time.
          </p>
        </section>
        <section id="choices" className={rowClass}>
          <RowLabel index={4} />
          <p className="max-w-[760px]">
            You can ask to see, correct or delete what I hold about you, or ask me to stop contacting you.
            Use the{' '}
            <Link
              href="/contact"
              className="text-fg underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
            >
              contact page
            </Link>{' '}
            to ask. You can also block analytics cookies in your browser settings.
          </p>
        </section>
      </div>
    </main>
  )
}
