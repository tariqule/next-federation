---
'@next-federation/next': minor
'@next-federation/sdk': minor
---

`withNextFederation` now fails with `NF-044` when a Pages Router host on React 19.2 or later imports `@next-federation/next/pages/components` and its `pages/_document` doesn't call `inlineSuspenseBoundaries`. Without it, React can send a server-rendered remote component hidden until JavaScript runs. Pass `withNextFederation(config, { pagesDocumentCheck: false })` only when no page server-renders a remote component.
