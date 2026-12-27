import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { DocLayout } from '@/components/doc-layout'
import { pages } from '@/lib/site'
import { TableOfContents, type TocItem } from '@/components/table-of-contents'
import type { ComponentPropsWithoutRef } from 'react'

type Props = { params: Promise<{ mdxPath?: string[] }> }
export const generateStaticParams = generateStaticParamsFor('mdxPath')
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { mdxPath = [] } = await params
  const page = pages['/' + mdxPath.join('/')]
  return page ? { title: page.href === '/' ? { absolute: page.title } : page.title, description: page.description } : { title: '404' }
}

export default async function Page({ params }: Props) {
  const resolved = await params
  const segments = resolved.mdxPath || []
  const page = pages['/' + segments.join('/')]
  if (!page) notFound()
  const { default: MDXContent, toc } = await importPage(segments)
  if (page.layout === 'landing') return <MDXContent params={resolved} />
  // The section links sit directly under the page title.
  const h1 = (props: ComponentPropsWithoutRef<'h1'>) => <><h1 {...props} /><TableOfContents items={toc as TocItem[]} steps={page.section === 'Tutorials'} /></>
  return <DocLayout page={page}><MDXContent params={resolved} components={{ h1 }} /></DocLayout>
}
