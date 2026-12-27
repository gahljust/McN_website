import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Public_Sans } from 'next/font/google'
import { SideMenu } from '@/components/side-menu'
import { SiteFooter } from '@/components/site-footer'
import { MdxPreferencesProvider } from '@/components/mdx-elements'
import { menu, site } from '@/lib/site'
import './globals.css'

const publicSans = Public_Sans({ subsets: ['latin'], variable: '--font-public-sans', display: 'swap' })

export const metadata: Metadata = {
  title: { default: site.title, template: '%s – McNulty Lab' },
  description: site.introduction,
  icons: { icon: '/images/bengal_logo.png', apple: '/images/bengal_logo.png' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" className={publicSans.variable}><body><a href="#main-content" className="skip-link">Skip to content</a><MdxPreferencesProvider><SideMenu menu={menu} university={site.university} /><div className="content"><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter /></div></MdxPreferencesProvider></body></html>
}
