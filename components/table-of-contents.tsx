export type TocItem = { id: string; value: string; depth: number }

/** Links to the main sections, plus a folded list of every step when `steps` is set. */
export function TableOfContents({ items, steps }: { items: TocItem[]; steps: boolean }) {
  const main = items.filter(item => item.depth === 2)
  const all = items.filter(item => item.depth >= 2 && item.depth <= 4)
  if (main.length < 3) return null
  return <nav className="page-sections" aria-label="On this page">
    <ul>{main.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.value}</a></li>)}</ul>
    {steps && all.length > main.length && <details><summary>Show every step</summary><ul>{all.map(item => <li key={item.id} data-depth={item.depth}><a href={`#${item.id}`}>{item.value}</a></li>)}</ul></details>}
  </nav>
}
