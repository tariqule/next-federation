---
'@next-federation/core': minor
'@next-federation/next': minor
'@next-federation/react': minor
'@next-federation/protocol': minor
---

Make the remote components failure policy configurable per remote.

- `components.failClosed: true` makes every `getComponentDescriptor` call for that remote fail closed, reading the descriptor as a plain call does (cached for `components.revalidate`, or no-store with `dynamic: true`), so static and ISR routes stay static. A plain call returns null when that read fails or the build isn't verified (without `cacheComponents`, the App Router's data cache keeps serving its last good descriptor during an outage; use `dynamic: true` or `{ strict: true }` to fail closed on every request), and reports the reason to `onEvent`. A per-call `strict` option still overrides it either way. Default `false`, so nothing changes until you set it.
- `components.failClosed: { reuseVerifiedSeconds }` (at most 60) keeps serving the build this process last verified after a network or HTTP failure only, never after a parse or signature failure. The result says `reused: true`.
- `components.ssr.refusalSeconds` sets how long the server keeps refusing a build whose code it refused, before checking it again (default 300). `'build'` keeps refusing until the host is given another build.
