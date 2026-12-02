---
'@next-federation/next': minor
---

Add `inlineSuspenseBoundaries` to `@next-federation/next/pages/server`. With React 19.2 and later, a finished Suspense boundary over 500 bytes on a large page is sent in a hidden `<div>` and revealed by a script, so a server-rendered remote component is invisible without JavaScript. Call it on the `html` of `Document.getInitialProps` in `pages/_document` to move that content into place on the server. HTML it doesn't recognize is returned unchanged.
