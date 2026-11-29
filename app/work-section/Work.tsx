import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../lib/projects'
import Reveal from '../components/Reveal'

// Bento grid of selected projects: wide and narrow cards alternate, each linking to
// its case study. Research on developer portfolios: 3 to 6 strong projects, each
// showing what was built, then a clear path to the rest.
const SPANS = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3']

const Work = ({ projects }: { projects: Project[] }) => {
  return (
    <section className="relative z-10 w-full bg-primary py-16 md:py-24" id="work">
      <div className="mx-auto w-[90%] lg:max-w-[1440px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Selected work
            </p>
            <h2 className="mt-4 max-w-[720px] text-[36px] font-medium leading-[1.05] tracking-tight md:text-[60px]">
              Products I have designed and shipped
            </h2>
          </div>
          <Link
            href="/work"
            className="btn-fill flex w-fit items-center gap-3 rounded-full border border-fg/30 py-3 pl-6 pr-5 text-[14px] font-medium transition-colors"
          >
            All 45+ projects <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-6">
          {projects.map((project, index) => (
            <li key={project.slug} className={`${SPANS[index % SPANS.length]}`}>
              <Reveal delay={(index % 2) * 80} className="h-full">
                <Link
                  href={`/work/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-fg/10 bg-secondary card-lift"
                >
                  <div className="img-zoom relative overflow-hidden bg-surface-2">
                    <Image
                      src={project.cover}
                      alt={`${project.name} screenshot`}
                      sizes="(max-width: 1024px) 90vw, 50vw"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    {project.category && (
                      <span className="absolute left-4 top-4 rounded-full bg-primary/85 px-3 py-1 text-[12px] backdrop-blur">
                        {project.category}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 p-6 md:p-7">
                    <div>
                      <h3 className="text-[22px] font-semibold md:text-[26px]">{project.name}</h3>
                      <p className="mt-2 line-clamp-2 max-w-[560px] text-[14px] leading-relaxed text-fg-soft md:text-[15px]">
                        {project.summary}
                      </p>
                      <p className="mt-4 text-[13px] text-muted">
                        {project.technologies.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-fg text-onfg transition-colors group-hover:bg-accent">
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Work
