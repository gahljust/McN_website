import configuration from '@/data/site.json'
import content from '@/lib/generated/content.json'
import { canonicalHref, neighbours } from './routing.mjs'

export interface PageDefinition {
  href: string
  source: string
  label: string
  section: string
  layout: string
  legacySource?: string
}
export interface ContentPage extends PageDefinition {
  title: string
  description: string
  headings: { id: string; value: string; depth: number }[]
  anchors: string[]
}
export interface MenuGroup { label: string; entries: { href: string; label: string }[] }

export const site = configuration
export const pages = content as Record<string, ContentPage>

/** The side menu: every page, in the order set by `navigation` in data/site.json. */
export const menu: MenuGroup[] = site.navigation.map(group => ({
  label: group.label,
  entries: group.pages.map(href => ({ href, label: pages[href].label })),
}))

/** Previous and next pages within a labelled menu group. */
export function pagerFor(href: string) {
  const group = site.navigation.find(item => item.label && item.pages.includes(href))
  if (!group) return null
  const { previous, next } = neighbours(group.pages, href)
  return { previous: previous ? pages[previous] : null, next: next ? pages[next] : null }
}
export function localHref(href: string) { return canonicalHref(href, site.redirects) }
