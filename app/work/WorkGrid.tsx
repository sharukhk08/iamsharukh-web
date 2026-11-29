'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Project } from '../lib/projects'

// Filterable project grid. Categories come from each project's `category` field.
export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState('All')
  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of projects) if (p.category) counts.set(p.category, (counts.get(p.category) ?? 0) + 1)
    return ['All', ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c)]
  }, [projects])
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-2 text-[14px] transition-colors ${
              active === c
                ? 'border-fg bg-fg text-onfg'
                : 'border-fg/15 text-fg-soft hover:border-fg hover:text-fg'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[14px] text-muted" aria-live="polite">
        {shown.length} project{shown.length === 1 ? '' : 's'}
      </p>

      <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((study, i) => (
          <li key={study.slug} className={i === 0 ? 'sm:col-span-2 lg:col-span-3' : undefined}>
            <Link
              href={`/work/${study.slug}`}
              className={`group flex h-full flex-col overflow-hidden ${i === 0 ? 'lg:flex-row' : ''} rounded-[28px] border border-fg/10 bg-secondary card-lift`}
            >
              <div className={`img-zoom relative overflow-hidden ${i === 0 ? 'lg:w-[62%]' : ''}`}>
                <Image
                  src={study.cover}
                  alt={`${study.name} screenshot`}
                  className="aspect-[16/10] w-full object-cover object-top"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                />
                {study.category && (
                  <span className="absolute left-3 top-3 rounded-full bg-onfg/80 px-3 py-1 text-[12px] backdrop-blur">
                    {study.category}
                  </span>
                )}
              </div>
              <div className={`flex flex-1 flex-col p-6 md:p-7 ${i === 0 ? 'lg:justify-center lg:p-12' : ''}`}>
                <h2 className="text-[22px] font-medium tracking-tight md:text-[26px]">{study.name}</h2>
                <p className="mt-2 line-clamp-3 text-[14px] text-muted">{study.summary}</p>
                <p className="mt-6 mt-auto border-t border-fg/10 pt-4 text-[13px] text-muted">
                  {study.technologies.slice(0, 3).join(' · ')}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
