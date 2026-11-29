import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, getPost, getPosts } from '../../lib/blog'
import { contactHref } from '../../lib/contact'
import { JsonLd } from '../../lib/jsonLd'
import AuthorBox from '../../components/AuthorBox'
import { monaSans } from '../../fonts/monaSans'
import ShareButtons from '../../components/ShareButtons'
import ProjectStrip from '../../components/ProjectStrip'
import { Markdown } from '../../lib/markdown'
import { pageMeta } from '../../lib/seo'
import { SITE } from '../../lib/site'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  return pageMeta({
    ownImage: true,
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
  })
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const url = `${SITE.url}/blog/${post.slug}`
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en',
    wordCount: post.content.split(/\s+/).length,
    image: `${url}/opengraph-image`,
    mainEntityOfPage: url,
    author: { '@type': 'Person', '@id': `${SITE.url}/#person`, name: SITE.name, url: `${SITE.url}/about` },
    publisher: { '@id': `${SITE.url}/#person` },
  }
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  }

  return (
    <main className="mx-auto w-[90%] max-w-[1440px] pt-10 md:pt-16">
      <JsonLd data={article} />
      <JsonLd data={breadcrumb} />

      {/* Editorial hero: title on the left, the author card on the right. */}
      <section className="grid items-end gap-12 pb-20 md:pb-28 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <Link href="/blog" className="link-slide font-semibold uppercase tracking-[0.18em] text-fg">
              Blog
            </Link>{' '}
            / {formatDate(post.date)}
          </p>
          {/* Post titles are long, so they use one step below the 80px page titles. */}
          <h1 className="mt-6 !text-[40px] font-medium leading-[1.05] tracking-tight md:!text-[64px]">{post.title}</h1>
          <p className="mt-8 max-w-[720px] text-[16px] leading-relaxed text-fg-soft md:text-[18px]">{post.description}</p>
        </div>
        <div className="card-lift overflow-hidden rounded-3xl border border-fg/10 [&>aside]:mt-0">
          <AuthorBox />
        </div>
      </section>

      <section className="grid gap-10 border-t border-fg/10 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
        <div className="order-2 lg:order-1 lg:sticky lg:top-28 lg:self-start [&>aside]:mt-0">
          <ShareButtons url={url} title={post.title} text={post.description} />
        </div>
        <div className="order-1 min-w-0 max-w-[760px] lg:order-2">
          <Markdown source={post.content} />

          <section className="card-lift mt-16 rounded-3xl border border-fg/10 bg-secondary p-6 sm:p-8 md:p-10">
            <h2 className={`${monaSans.className} text-[26px] font-medium tracking-tight md:text-[34px]`}>Need a hand with your project?</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-fg-soft">
              I am Sharukh Khan, a full-stack developer in Hisar, Haryana. Tell me
              what you are building and I will reply with next steps.
            </p>
            <Link
              href={contactHref()}
              className="btn-fill mt-8 inline-block rounded-full border border-fg bg-fg px-6 py-3 text-[14px] font-medium text-onfg"
            >
              Send an enquiry
            </Link>
          </section>
        </div>
      </section>

      <ProjectStrip />
    </main>
  )
}
