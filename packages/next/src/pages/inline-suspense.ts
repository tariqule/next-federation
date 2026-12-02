// React 19.2+ outlines a finished Suspense boundary of over 500 bytes once the
// response passes React's `progressiveChunkSize`: its fallback stays in place
// and its content follows in `<div hidden id="S:…">`, moved in by an inline
// `$RC` script. A remote component always has its own boundary, so on a large
// page its server HTML is invisible without JavaScript (vercel/next.js#91806).
// The Pages Router renders the whole page before sending it, so this does on
// the server what that script does in the browser. Anything it does not
// recognize leaves the HTML unchanged.

const SCRIPT = /<script(?: nonce="[^"]*")?>([\s\S]*?)<\/script>/g
const REVEAL_CALL = /\$RC\("([^"<>]+)","([^"<>]+)"\);?/g
const REVEAL_CALLS = /(?:\$RC\("[^"<>]+","[^"<>]+"\);?)+$/
const TIMER = 'requestAnimationFrame(function(){$RT=performance.now()});'
const MARKER = /<!--(\$|\$\?|\$~|\$!|&|\/\$|\/&)-->/g

/** The script holds only React's reveal runtime and `$RC` calls, nothing else. */
function isRevealScript(body: string): boolean {
  if (body === TIMER) return true
  if (!REVEAL_CALLS.test(body)) return false
  const runtime = body.replace(REVEAL_CALLS, '')
  return (
    runtime === '' ||
    (runtime.startsWith('$RB=[];$RV=function') &&
      runtime.includes('$RC=function') &&
      !/\$R[A-Z]\(/.test(runtime))
  )
}

/** Index of the `<!--/$-->` that closes the boundary opened before `from`. */
function boundaryEnd(html: string, from: number): number {
  MARKER.lastIndex = from
  let depth = 0
  for (let m = MARKER.exec(html); m; m = MARKER.exec(html)) {
    const closing = m[1] === '/$' || m[1] === '/&'
    if (closing && depth === 0) return m.index
    depth += closing ? -1 : 1
  }
  return -1
}

/**
 * Pages Router: moves the content of finished Suspense boundaries that React
 * held back in hidden segments into place, and drops React's reveal scripts,
 * so the page shows without JavaScript and hydrates as after the reveal. Use
 * it on the `html` of `Document.getInitialProps` in `pages/_document`.
 */
export function inlineSuspenseBoundaries(html: string): string {
  if (!html.includes('<div hidden id="')) return html
  const scripts: { tag: string; body: string }[] = []
  for (const m of html.matchAll(SCRIPT)) {
    const body = m[1]!
    if (!body.includes('$R')) continue
    // A script of React's runtime this does not know: leave the page as is.
    if (!isRevealScript(body)) return html
    scripts.push({ tag: m[0], body })
  }
  if (scripts.length === 0) return html

  let out = html
  for (const script of scripts) {
    for (const [, boundaryId, segmentId] of script.body.matchAll(REVEAL_CALL)) {
      const call = `$RC("${boundaryId}","${segmentId}")`
      const open = `<div hidden id="${segmentId}">`
      const callAt = out.indexOf(call)
      const scriptAt = out.lastIndexOf('<script', callAt)
      const segmentAt = out.lastIndexOf(open, scriptAt)
      // React writes each segment just before the script that reveals it.
      if (segmentAt < 0 || out.slice(scriptAt - 6, scriptAt) !== '</div>') {
        return html
      }
      const content = out.slice(segmentAt + open.length, scriptAt - 6)
      out = out.slice(0, segmentAt) + out.slice(scriptAt)
      const placeholder = `<!--$?--><template id="${boundaryId}"></template>`
      const at = out.indexOf(placeholder)
      const end = at < 0 ? -1 : boundaryEnd(out, at + placeholder.length)
      if (end < 0) return html
      out = `${out.slice(0, at)}<!--$-->${content}${out.slice(end)}`
    }
  }
  for (const { tag } of scripts) {
    if (!out.includes(tag)) return html
    out = out.replace(tag, '')
  }
  // Every boundary React held back is in place, or nothing changes.
  return /\$RC\("|\$RC=function/.test(out) ? html : out
}
