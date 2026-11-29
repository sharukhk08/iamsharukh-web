import CountUp from '../components/effects/CountUp'

const STATS = [
  { to: 45, suffix: '+', label: 'projects shipped' },
  { to: 7, suffix: '', label: 'years as a developer' },
  { to: 50, suffix: '+', label: 'students trained' },
  { to: 10, suffix: '', label: 'students placed in jobs' },
]

export default function StatsBand() {
  return (
    <section className="w-full bg-primary pb-16 md:pb-24" aria-label="Numbers">
      <dl className="mx-auto grid w-[90%] grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-fg/10 bg-fg/10 lg:max-w-[1440px] lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col bg-secondary p-6 md:p-10">
            <dd className="order-1 text-[44px] font-light leading-none tracking-tight md:text-[72px]">
              <CountUp to={stat.to} suffix={stat.suffix} />
            </dd>
            <dt className="order-2 mt-3 text-[13px] text-muted md:text-[15px]">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
