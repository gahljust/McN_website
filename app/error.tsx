'use client'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="document prose"><h1>Unable to load this page</h1><button type="button" className="button" onClick={reset}>Try again</button></div>
}
