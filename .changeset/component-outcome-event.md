---
'@next-federation/core': minor
'@next-federation/react': minor
'@next-federation/protocol': minor
---

Add `component:outcome`, one flat event to record against a host's budget: `{ remote, buildId, expose, env, outcome, reason, code, ms }`. A strict descriptor that fails reports `omit`. `preload(descriptor, { timeoutMs })` reports `ready`, `timeout`, `refused` or `omit`, and `recover` for the first ready one after an outcome that was not. A caller timeout still never cancels the shared load. Servers deliver it to `onEvent`, browsers as the `nf:component` event.
