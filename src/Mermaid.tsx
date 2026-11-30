import { useEffect, useId, useState } from 'react'

// Renders a Mermaid diagram on the client. The library is loaded on demand,
// so it stays out of the initial bundle and out of the prerendered HTML.
export function Mermaid({ chart, label }: { chart: string; label: string }) {
  const id = 'm' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const [svg, setSvg] = useState('')

  useEffect(() => {
    let cancelled = false
    import('mermaid').then(async ({ default: mermaid }) => {
      const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
      mermaid.initialize({
        startOnLoad: false,
        theme: dark ? 'dark' : 'neutral',
        fontFamily: 'inherit',
        sequence: { mirrorActors: false },
      })
      const result = await mermaid.render(id, chart)
      if (!cancelled) setSvg(result.svg)
    })
    return () => {
      cancelled = true
    }
  }, [chart, id])

  return <figure className="diagram" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />
}
