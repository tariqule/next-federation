---
'@next-federation/core': minor
'@next-federation/next': minor
'@next-federation/sdk': minor
---

Add a strict, fail-closed descriptor policy for remote components.

- `getComponentDescriptor(federation, remote, { strict: true })` (App Router and Pages Router) and `fetchStrictComponentDescriptor(federation, remote)` from `@next-federation/core/components` return `{ ok: true, descriptor }` only for a build fetched now (`no-store`) and verified for server rendering. Anything else is `{ ok: false, reason, code }`, with `reason` one of `network`, `http`, `parse`, `unsigned` or `bad-signature`. They never return a last known build, an unsigned build or a browser-only build.
- Both emit the descriptor event either way: `component:descriptor` with `outcome: 'ready'`, or `component:error` with `phase: 'descriptor'`, `outcome`, `reason`, `code` and `ms`.
- `fetchStrictComponentDescriptor` also runs in a browser, so an SPA can verify a descriptor before it loads anything.
- New error code `NF-042`: a build the strict policy refuses because it is not verified for server rendering.
- `fetchComponentDescriptor` failures now carry a `reason`.

Default behavior is unchanged.
