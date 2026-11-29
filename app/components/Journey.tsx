import { journey } from '../lib/journey'
import { monaSans } from '../fonts/monaSans'
import CountUp from './effects/CountUp'
import IconBadge from './IconBadge'
import Reveal from './Reveal'

const STATS = [
  { to: 7, suffix: '', label: 'years as a developer' },
  { to: 50, suffix: '+', label: 'students trained' },
  { to: 10, suffix: '', label: 'students placed' },
]

// Two columns: title, intro and numbers stay in view on the left, the timeline
// reads down the right. Content comes from app/lib/journey.ts so a new chapter is
// one entry in that list. The section brings its own page width, like the other
// sections on the About page.
export default function Journey() {
  return (
    <section
      className="mx-auto grid w-[90%] max-w-[1440px] gap-12 border-t border-fg/10 py-20 md:py-32 lg:grid-cols-12 lg:gap-16"
      aria-labelledby="journey-title"
    >
      <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          How I got here
        </p>
        <h2
          id="journey-title"
          className={`${monaSans.className} mt-4 text-[34px] font-medium leading-[1.05] tracking-tight text-fg md:text-[56px]`}
        >
          My journey
        </h2>
        <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-fg-soft md:text-[17px]">
          From learning to code to building software for clients, starting a company in Hisar and
          teaching the next group of developers.
        </p>

        <dl className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-[28px] border border-fg/10 bg-fg/10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col bg-secondary p-4 sm:p-6">
              <dt className="order-2 mt-3 text-[12px] text-muted sm:text-[14px]">{stat.label}</dt>
              <dd className="order-1 text-[30px] font-light leading-none tracking-tight md:text-[48px]">
                <CountUp to={stat.to} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ol className="relative space-y-5 border-l border-fg/15 pl-8 md:pl-12 lg:col-span-7">
        {journey.map((step, index) => (
          <li key={step.title} className="relative">
            {/* 12px dot centred on the 1px line (pl-8 / md:pl-12 plus the border). */}
            <span
              aria-hidden="true"
              className="absolute -left-[39px] top-8 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20 md:-left-[55px]"
            />
            <Reveal delay={(index % 3) * 80}>
              <div className="card-lift flex gap-4 rounded-3xl border border-fg/10 bg-secondary p-6 md:gap-5 md:p-8">
                <IconBadge icon={step.icon} className="self-start" />
                <div>
                  <p className="text-[13px] font-medium text-muted">{step.label}</p>
                  <h3 className="mt-1 text-[20px] font-semibold tracking-tight md:text-[24px]">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{step.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
