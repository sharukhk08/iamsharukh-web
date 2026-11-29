import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import CountUp from '../components/effects/CountUp'
import Reveal from '../components/Reveal'
import { monaSans } from '../fonts/monaSans'
import { contactHref } from '../lib/contact'

const stats = [
  { to: 7, suffix: '', label: 'years of experience' },
  { to: 50, suffix: '+', label: 'students trained' },
  { to: 10, suffix: '', label: 'placed in jobs' },
]

// Split layout: pitch and buttons on the left, the numbers stacked on the right.
const LearnTeaser = () => (
  <section
    className="relative z-10 w-full bg-surface-2 py-20 text-fg md:py-32"
    id="learn"
  >
    <div className="mx-auto grid w-[90%] items-center gap-12 lg:max-w-[1440px] lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Learn
        </p>
        <h2
          className={`${monaSans.className} mt-4 text-[34px] font-medium leading-[1.05] tracking-tight md:text-[56px]`}
        >
          Learn with me
        </h2>
        <p className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
          Mentoring and Innovaft courses in web and app development, taught in Hisar. Beginners welcome.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            href="/learn"
            className="btn-fill flex items-center gap-3 rounded-full border border-fg bg-fg py-3 pl-6 pr-5 text-[14px] font-medium text-onfg"
          >
            See the courses <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/learn/hisar"
            className="btn-fill rounded-full border border-fg/30 px-6 py-3 text-[14px] font-medium"
          >
            Courses in Hisar
          </Link>
          <Link
            href={contactHref('learning')}
            className="btn-fill rounded-full border border-fg/30 px-6 py-3 text-[14px] font-medium"
          >
            Ask about a course
          </Link>
        </div>
      </div>

      <Reveal>
        <dl className="divide-y divide-fg/10 rounded-[28px] border border-fg/10 bg-secondary px-6 md:px-10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline justify-between gap-6 py-6 md:py-8">
              <dt className="order-2 text-right text-[14px] text-muted md:text-[16px]">{stat.label}</dt>
              <dd className="order-1 text-[48px] font-light leading-none tracking-tight md:text-[80px]">
                <CountUp to={stat.to} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
)

export default LearnTeaser
