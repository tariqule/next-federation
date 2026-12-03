---
'@next-federation/react': minor
'@next-federation/protocol': minor
'@next-federation/sdk': minor
---

A remote component whose build does not list the requested expose in its signed descriptor is now refused with `NF-043` before any request, on the server and in the browser. It used to fail as a transient `NF-029` and was retried. The refusal holds until the host is given another build. Preload reports it as `refused`.
