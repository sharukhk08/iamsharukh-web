import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Marquee from '../components/effects/Marquee'
import Reveal from '../components/Reveal'
import { services } from '../lib/services'
import { STACK } from '../lib/stack'

// Numbered service rows: easy to scan, and the whole row is a link.
const ServicesSection = () => {
  return (
    <section className="relative z-10 w-full bg-primary py-16 text-fg md:py-24" id="services">
      <div className="mx-auto w-[90%] lg:max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-12 lg:self-start">
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Services
            </p>
            <h2 className="mt-4 text-[36px] font-medium leading-[1.05] tracking-tight md:text-[60px]">
              What I can build for you
            </h2>
            <p className="mt-5 max-w-[460px] text-[16px] leading-relaxed text-fg-soft md:text-[17px]">
              Websites, web apps and mobile apps with Next.js, React and React Native. Pick a
              service to see what is included.
            </p>
            <Link
              href="/services"
              className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium underline underline-offset-4 hover:no-underline"
            >
              See all services <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <ol className="border-t border-fg/15">
            {services.map((service, index) => (
              <li key={service.slug} className="border-b border-fg/15">
                <Reveal delay={(index % 4) * 60}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex items-start gap-5 py-6 md:gap-8 md:py-8"
                  >
                    <span className="pt-1 text-[14px] text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <span className="flex-1">
                      <span className="block text-[20px] font-medium leading-snug transition-colors group-hover:text-accent md:text-[28px]">
                        {service.title}
                      </span>
                      <span className="mt-2 block max-w-[560px] text-[14px] leading-relaxed text-muted md:text-[15px]">
                        {service.tagline}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={22}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14">
          <Marquee
            items={STACK.map((tech) => (
              <span key={tech} className="rounded-full border border-fg/25 px-4 py-2 text-[14px] text-fg-soft">
                {tech}
              </span>
            ))}
          />
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
