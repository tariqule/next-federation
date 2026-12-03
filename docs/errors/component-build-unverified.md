# NF-042: Remote component build refused: not verified

## Why This Error Occurred

The host resolved a components remote's descriptor with the strict policy (`getComponentDescriptor(federation, remote, { strict: true })` or `fetchStrictComponentDescriptor`), and the build is not one it may render on the server. The result is `{ ok: false, reason: 'unsigned', code: 'NF-042' }`, and the strict policy hands out no descriptor, not even a browser-only one.

The message names the case:

- The descriptor is not signed, or not signed or pinned for this host.
- The host has no `components.ssr` trust policy (`publicKeys` or `pinned`) for this remote.
- The build has no server code, or the host refuses to load it, for example because its manifest lists nested remotes.
- The host's Node.js is older than 20.16.

A bad signature is `NF-027`, and a descriptor that could not be fetched or read is `NF-029`.

## Possible Ways to Fix It

- Sign the remote's builds with `NF_COMPONENTS_SIGNING_KEY`, and list the matching public key in the host:

  ```ts
  // federation.ts
  components: { ssr: { publicKeys: [/* the remote's public JWK */] } }
  ```

- Build the remote with server code, and expose its nested components from their own remote.
- Run the host on Node.js 20.16 or newer.
- To render unverified builds in the browser instead, resolve the descriptor without `strict`.

## Useful Links

- [Remote components: integrity](../guides/remote-components/security.mdx#integrity-server-rendering)
- [Fail closed with the strict policy](../guides/remote-components/host-configuration.mdx#fail-closed-with-the-strict-policy)
