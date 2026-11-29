import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, LayoutTemplate } from 'lucide-react'
import { SERVICE_ICONS } from '../lib/icons'
import type { ProjectImage } from '../lib/projects'

// Image-led service card: a real project screenshot on top, an orange icon tile
// overlapping it, then the title, tagline and a "Learn more" row.
export default function ServiceCard({
  slug,
  title,
  tagline,
  image,
  as: Heading = 'h3',
}: {
  slug: string
  title: string
  tagline: string
  image?: ProjectImage
  as?: 'h2' | 'h3'
}) {
  const Icon = SERVICE_ICONS[slug] ?? LayoutTemplate
  return (
    <Link
      href={`/services/${slug}`}
      className="card-lift group flex h-full flex-col overflow-hidden rounded-[28px] border border-fg/10 bg-secondary"
    >
      {image && (
        <div className="img-zoom relative overflow-hidden bg-surface-2">
          <Image
            src={image}
            alt=""
            sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 30vw"
            className="aspect-[16/10] w-full object-cover object-top"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/10 to-transparent" />
        </div>
      )}
      <div className="relative flex flex-1 flex-col px-7 pb-7 md:px-8 md:pb-8">
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
            image ? '-mt-7' : 'mt-7'
          }`}
        >
          <Icon size={26} aria-hidden="true" />
        </span>
        <Heading className="mt-6 text-[24px] font-medium leading-[1.1] tracking-tight md:text-[28px]">{title}</Heading>
        <p className="mt-3 text-[15px] leading-relaxed text-fg-soft">{tagline}</p>
        <span className="mt-auto flex items-center justify-between border-t border-fg/10 pt-5 text-[14px] font-medium">
          Learn more
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-fg/15 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </span>
      </div>
    </Link>
  )
}
