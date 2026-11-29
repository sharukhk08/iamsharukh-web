import { MessageCircle, ClipboardList, Hammer, Rocket } from 'lucide-react'
import Reveal from '../components/Reveal'

const ICONS = [MessageCircle, ClipboardList, Hammer, Rocket]

const STEPS = [
  { title: 'Discover', text: 'A free 30-minute call to understand your goal, users and deadline.' },
  { title: 'Plan', text: 'Scope, milestones and a delivery plan agreed before any code is written.' },
  { title: 'Build', text: 'Weekly progress you can see and test, built with Next.js, React and React Native.' },
  { title: 'Launch', text: 'Deployment, handover and support for fixes and improvements after launch.' },
]

export default function Process() {
  return (
    <section className="w-full bg-primary py-16 md:py-24" id="process">
      <div className="mx-auto w-[90%] lg:max-w-[1440px]">
        <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          How I work
        </p>
        <h2 className="mt-4 max-w-[760px] text-[36px] font-medium leading-[1.05] tracking-tight md:text-[60px]">
          A clear path from first call to launch
        </h2>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 80} className="h-full">
                <div className="card-lift flex h-full flex-col rounded-[28px] border border-fg/10 bg-secondary p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-[44px] font-light leading-none text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                      {(() => {
                        const Icon = ICONS[index]
                        return <Icon size={22} aria-hidden="true" />
                      })()}
                    </span>
                  </div>
                  <h3 className="mt-10 text-[22px] font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
