import type { Metadata } from 'next'
import { pageMeta } from '../lib/seo'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { monaSans } from '../fonts/monaSans'
import RevealWords from '../components/effects/RevealWords'
import PageBackdrop from '../components/PageBackdrop'
import ProjectStrip from '../components/ProjectStrip'
import Reveal from '../components/Reveal'
import { formatDate, getPosts } from '../lib/blog'
import { JsonLd, itemListJsonLd } from '../lib/jsonLd'
import { SITE } from '../lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Blog',
  description:
    'Practical notes on Next.js, React, Figma to code and getting AI-built apps ready for launch.',
  path: '/blog',
})

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog` },
  ],
}

type Post = ReturnType<typeof getPosts>[number]

// One post card. The newest post is shown larger in the hero.
function PostCard({ post, number, featured = false }: { post: Post; number: string; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`card-lift group flex h-full flex-col rounded-3xl border border-fg/10 bg-secondary ${featured ? 'p-6 md:p-10' : 'p-6 md:p-8'}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className={`${monaSans.className} text-[36px] font-light leading-none text-accent md:text-[44px]`}>{number}</span>
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
          {formatDate(post.date)}
        </p>
      </div>
      <h2
        className={`${monaSans.className} mt-8 font-medium leading-snug tracking-tight ${
          featured ? 'text-[26px] md:text-[36px]' : 'text-[22px] md:text-[26px]'
        }`}
      >
        {post.title}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-fg-soft">
        {post.description}
      </p>
      <span className="mt-auto flex justify-end pt-8" aria-hidden="true">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-fg text-onfg transition-colors group-hover:bg-accent">
          <ArrowUpRight size={18} />
        </span>
      </span>
    </Link>
  )
}

export default function BlogPage() {
  const posts = getPosts()
  const [latest, ...rest] = posts

  return (
    <main className="mx-auto w-[90%] max-w-[1440px] pt-10 md:pt-16">
      <JsonLd data={breadcrumb} />
      <JsonLd data={itemListJsonLd(posts.map((post) => ({ name: post.title, path: `/blog/${post.slug}` })))} />
      <PageBackdrop />

      {/* Editorial hero: title on the left, the newest post on the right. */}
      <section className="grid items-center gap-12 pb-20 md:pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Practical notes
          </p>
          <h1 className="mt-6 !text-[44px] font-medium leading-[1.02] tracking-tight md:!text-[80px]">
            <RevealWords text="Blog" />
          </h1>
          <p className="mt-8 max-w-[560px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">
            Practical notes on Next.js, React, Figma to code and getting AI-built
            apps ready for launch.
          </p>
        </div>
        <Reveal className="h-full">
          {latest ? (
            <PostCard post={latest} number="01" featured />
          ) : (
            <p className="rounded-3xl border border-fg/10 bg-secondary p-8 text-muted">Posts are coming soon.</p>
          )}
        </Reveal>
      </section>

      {rest.length > 0 && (
        <section className="border-t border-fg/10 py-20 md:py-32">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, index) => (
              <li key={post.slug}>
                <Reveal delay={(index % 3) * 80} className="h-full">
                  <PostCard post={post} number={String(index + 2).padStart(2, '0')} />
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ProjectStrip />
    </main>
  )
}
