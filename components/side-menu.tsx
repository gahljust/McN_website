'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { SiteSearch } from './site-search'
import type { MenuGroup } from '@/lib/site'

export function SideMenu({ menu, university }: { menu: MenuGroup[]; university: string }) {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    function keyboard(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [open])
  return <header className="side" data-open={open}>
    <div className="side-inner">
      <div className="side-bar">
        <Link className="side-mark" href="/" onClick={() => setOpen(false)}><Image src="/images/bengal_logo.png" alt="" width={44} height={44} preload /><span>McNulty Lab<small>{university}</small></span></Link>
        <SiteSearch />
        <button ref={toggle} type="button" className="side-toggle" aria-expanded={open} aria-controls="side-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <nav id="side-menu" className="side-menu" aria-label="All pages">
        {menu.map((group, index) => <div className="side-group" key={index}>
          {group.label && <h2>{group.label}</h2>}
          <ul>{group.entries.map(entry => <li key={entry.href}><Link href={entry.href} aria-current={pathname === entry.href ? 'page' : undefined} onClick={() => setOpen(false)}>{entry.label}</Link></li>)}</ul>
        </div>)}
      </nav>
    </div>
  </header>
}
