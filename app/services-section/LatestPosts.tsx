import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { monaSans } from '../fonts/monaSans'

type Post = { slug: string; title: string; description: string; date: string }

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

// The newest post as a large card, the others as a compact list beside it.
const LatestPosts = ({ posts }: { posts: Post[] }) => {
  if (posts.length === 0) return null
  const [first, ...rest] = posts
  return (
    <section
      className="relative z-10 w-full bg-primary py-20 text-fg md:py-32"
      id="writing"
    >
      <div className="mx-auto w-[90%] lg:max-w-[1440px]">
        <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Blog
        </p>
        <h2
          className={`${monaSans.className} mt-4 max-w-[760px] text-[34px] font-medium leading-[1.05] tracking-tight md:text-[56px]`}
        >
          Latest writing
        </h2>
        <p className="mt-5 max-w-[620px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
          Practical notes on Next.js, Figma to code and getting AI-built apps ready to launch.
        </p>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="h-full">
            <Link
              href={`/blog/${first.slug}`}
              className="card-lift group flex h-full min-h-[320px] flex-col rounded-3xl border border-fg/10 bg-secondary p-8 md:min-h-[420px] md:p-12"
            >
              <p className="text-[13px] text-muted">{formatDate(first.date)}</p>
              <h3
                className={`${monaSans.className} mt-4 max-w-[640px] text-[28px] font-medium leading-[1.1] tracking-tight md:text-[42px]`}
              >
                {first.title}
              </h3>
              <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[17px]">
                {first.description}
              </p>
              <div aria-hidden="true" className="mt-auto flex justify-end pt-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-fg text-onfg transition-colors group-hover:bg-accent">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={80} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-fg/10 bg-secondary p-6 md:p-8">
              {rest.length > 0 && (
                <ul className="divide-y divide-fg/10">
                  {rest.map((post) => (
                    <li key={post.slug} className="py-5 first:pt-0">
                      <Link href={`/blog/${post.slug}`} className="group flex items-start justify-between gap-4">
                        <span>
                          <span className="block text-[13px] text-muted">{formatDate(post.date)}</span>
                          <span className="mt-1.5 block text-[18px] font-semibold leading-snug md:text-[20px]">
                            <span className="link-slide">{post.title}</span>
                          </span>
                          <span className="mt-2 block text-[14px] leading-relaxed text-fg-soft">{post.description}</span>
                        </span>
                        <ArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-muted transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-6">
                <Link
                  href="/blog"
                  className="btn-fill flex w-fit items-center gap-3 rounded-full border border-fg/30 py-3 pl-6 pr-5 text-[14px] font-medium"
                >
                  Read all posts <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default LatestPosts
