import Link from 'next/link'
import type { ReactNode } from 'react'
import { pagerFor, type ContentPage } from '@/lib/site'

function Pager({ href }: { href: string }) {
  const pager = pagerFor(href)
  if (!pager) return null
  const { previous, next } = pager
  return <nav className="pager" aria-label="Previous and next">
    {previous && <Link className="pager-previous" href={previous.href} rel="prev">← {previous.label}</Link>}
    {next && <Link className="pager-next" href={next.href} rel="next">{next.label} →</Link>}
  </nav>
}

export function DocLayout({ page, children }: { page: ContentPage; children: ReactNode }) {
  return <div className="document" key={page.href}>
    <article className="prose" data-pagefind-body>{children}</article>
    <Pager href={page.href} />
  </div>
}
