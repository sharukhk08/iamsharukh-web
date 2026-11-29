import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getProjects } from '../lib/projects'

// Three real project cards with screenshots, to show proof on text-heavy pages.
export default function ProjectStrip({
  title = 'Recent projects',
  categories,
  offset = 0,
}: {
  title?: string
  categories?: string[]
  offset?: number
}) {
  const all = getProjects()
  const picked = categories?.length ? all.filter((p) => p.category && categories.includes(p.category)) : []
  const list = [...picked, ...all.filter((p) => !picked.includes(p)).slice(offset)].slice(0, 3)
  return (
    <section className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[28px] md:text-[40px]">{title}</h2>
        <Link href="/work" className="btn-fill inline-flex items-center gap-2 rounded-full border border-fg/30 px-5 py-2.5 text-[14px] font-medium">
          All projects <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-fg/10 bg-secondary">
              <div className="img-zoom overflow-hidden">
                <Image src={p.cover} alt={`${p.name} screenshot`} sizes="(max-width: 640px) 90vw, 30vw" className="aspect-[16/10] w-full object-cover object-top" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                {p.category && <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent">{p.category}</span>}
                <span className="mt-1 text-[19px] font-medium">{p.name}</span>
                <span className="mt-2 text-[14px] leading-relaxed text-fg-soft">{p.summary}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
