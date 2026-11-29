import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { monaSans } from '../fonts/monaSans'

// Connects this site to the owner's company site. Only addresses that were
// checked and respond are linked. blog.innovaft.com is left out on purpose while
// it returns an error.
const links = [
  { label: 'Visit Innovaft', href: 'https://innovaft.com/' },
  { label: 'Innovaft portfolio', href: 'https://innovaft.com/portfolio' },
  { label: 'Innovaft courses', href: 'https://learn.innovaft.com/our-courses' },
  { label: 'Book a free demo class', href: 'https://innovaft.com/book-a-free-demo' },
]

const rowClass = 'group flex items-center justify-between gap-4 py-4 text-[16px] font-medium md:py-5 md:text-[18px]'
const arrowClass =
  'shrink-0 text-muted transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent'

// Two columns: the story on the left, the company links as a list on the right.
export default function InnovaftBand({ className = '' }: { className?: string }) {
  return (
    <section
      className={`grid gap-10 rounded-3xl border border-fg/10 bg-secondary p-8 md:p-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20 ${className}`}
      aria-labelledby="innovaft-title"
    >
      <div>
        <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Innovaft
        </p>
        <h2
          id="innovaft-title"
          className={`${monaSans.className} mt-4 text-[34px] font-medium leading-[1.05] tracking-tight text-fg md:text-[56px]`}
        >
          My company: Innovaft
        </h2>
        <p className="mt-5 max-w-[620px] text-[16px] leading-relaxed text-fg-soft md:text-[17px]">
          I am co-founder and CTO of Innovaft, a web development company and training institute in Hisar.
          Come to Innovaft for team projects, hosting and maintenance, or to learn web and app development
          in person. For direct work with me, use this site.
        </p>
      </div>

      <ul className="divide-y divide-fg/10 border-y border-fg/10">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
              <span className="link-slide">{link.label}</span>
              <ArrowUpRight size={18} aria-hidden="true" className={arrowClass} />
            </a>
          </li>
        ))}
        <li>
          <Link href="/learn" className={rowClass}>
            <span className="link-slide">Learn with me</span>
            <ArrowUpRight size={18} aria-hidden="true" className={arrowClass} />
          </Link>
        </li>
      </ul>
    </section>
  )
}
