import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '../lib/projects'

// Two rows of real project screens that drift in opposite directions. Hover pauses a row.
export default function Showreel({ projects }: { projects: Project[] }) {
  const list = projects.slice(0, 16)
  const rows = [list.filter((_, i) => i % 2 === 0), list.filter((_, i) => i % 2 === 1)]
  return (
    <section className="w-full overflow-hidden bg-primary py-16 md:py-24" aria-label="Project screens">
      <div className="mx-auto mb-10 w-[90%] lg:max-w-[1440px]">
        <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Showreel
        </p>
        <h2 className="mt-4 max-w-[760px] text-[36px] font-medium leading-[1.05] tracking-tight md:text-[60px]">
          Real products, real screens
        </h2>
      </div>
      <div className="flex flex-col gap-4">
        {rows.map((row, r) => (
          <div key={r} className="reel-row group flex w-max gap-4">
            <div className={`flex gap-4 ${r ? 'animate-marquee-right' : 'animate-marquee-left'} group-hover:[animation-play-state:paused]`}>
              {[...row, ...row].map((p, i) => (
                <Link
                  key={`${p.slug}-${i}`}
                  href={`/work/${p.slug}`}
                  className="img-zoom card-lift relative block w-[280px] shrink-0 overflow-hidden rounded-2xl border border-fg/10 bg-secondary md:w-[380px]"
                >
                  <Image src={p.cover} alt={`${p.name} screenshot`} sizes="380px" className="aspect-[16/10] w-full object-cover object-top" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-primary/85 px-3 py-1 text-[12px] backdrop-blur">{p.name}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
