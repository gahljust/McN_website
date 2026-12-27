import { site } from '@/lib/site'

export function SiteFooter() {
  return <footer className="site-footer"><span>ISU {new Date().getFullYear()} © Dr. McNulty</span><a href={site.repository} target="_blank" rel="noopener noreferrer">GitHub</a></footer>
}
