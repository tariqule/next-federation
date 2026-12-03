---
'@next-federation/server': minor
'@next-federation/protocol': minor
---

Add `nf-check-compat` and `nf-host-contract`, to check a components build against every host before its pointer moves. Each host build writes a `host-contract.json` with the exposes it renders, the shared versions it registers and whether it renders on the server. `nf-check-compat` takes the candidate descriptor, those contracts and the public key, and exits 1 when the build is unsigned or its signature fails, an expose is missing, a shared range rejects a host's version, or a server-rendering host gets a build without server code. The share and expose checks are the runtime's own, now exported from `@next-federation/protocol`.
