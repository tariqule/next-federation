---
'@next-federation/react': patch
---

A dev server that re-evaluates a host-provided shared module no longer turns remote server rendering off with `NF-028`. The share cache check now compares a module's exports, not its namespace object, so a new namespace with the same export values counts as the same module. Two genuinely different copies are still caught.
