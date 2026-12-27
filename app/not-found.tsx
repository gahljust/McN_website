import Link from 'next/link'

export default function NotFound() {
  return <div className="document prose"><h1>Page not found</h1><p>Pick a page from the menu, or go back to the <Link href="/">home page</Link>.</p></div>
}
