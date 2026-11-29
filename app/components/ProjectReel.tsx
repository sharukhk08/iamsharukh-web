import Image from 'next/image'
import { getProjects } from '../lib/projects'

// Two columns of real project screens that scroll in opposite directions,
// the same motion as the home hero. Decorative, so it is hidden from screen readers.
export default function ProjectReel({ offset = 0, className = '' }: { offset?: number; className?: string }) {
  const all = getProjects()
  const pick = [...all.slice(offset), ...all.slice(0, offset)].slice(0, 6)
  const cols = [pick.slice(0, 3), pick.slice(3, 6)]
  return (
    <div
      aria-hidden="true"
      className={`relative grid h-[460px] grid-cols-2 gap-4 overflow-hidden rounded-[28px] [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)] md:h-[560px] ${className}`}
    >
      {cols.map((col, c) => (
        <div key={c} className={`flex flex-col gap-4 ${c ? 'animate-reel-down' : 'animate-reel-up'}`}>
          {[...col, ...col].map((p, i) => (
            <div key={`${p.slug}-${i}`} className="overflow-hidden rounded-2xl border border-fg/10 bg-surface-2 shadow-lg">
              <Image src={p.cover} alt="" sizes="(max-width: 1024px) 45vw, 22vw" className="aspect-[4/3] w-full object-cover object-top" />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
