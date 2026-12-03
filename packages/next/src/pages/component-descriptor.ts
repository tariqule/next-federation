import type { Federation } from '@next-federation/core'
import { getDescriptorFile } from '../server/island-cache.legacy.ts'
import {
  resolveComponentDescriptor,
  resolveStrictComponentDescriptor,
} from '../server/component-descriptor.ts'
import type {
  ComponentDescriptorOptions,
  RemoteComponentDescriptor,
  StrictComponentDescriptorResult,
} from '../server/component-descriptor.ts'

/**
 * Pages Router: the build of a components remote this render uses, for the
 * `descriptor` prop of a component made with `createRemoteComponent`. Call it
 * in `getServerSideProps` or `getStaticProps` and return it in `props`. Returns
 * the last known build when the remote is down, null when none was ever
 * fetched. With `{ strict: true }`: `{ ok: true, descriptor }` for a build
 * fetched now and verified for server rendering, else `{ ok: false, reason,
 * code }`.
 */
export function getComponentDescriptor(
  federation: Federation,
  remote: string,
  options: ComponentDescriptorOptions & { strict: true }
): Promise<StrictComponentDescriptorResult>
export function getComponentDescriptor(
  federation: Federation,
  remote: string,
  options?: ComponentDescriptorOptions & { strict?: false }
): Promise<RemoteComponentDescriptor | null>
export function getComponentDescriptor(
  federation: Federation,
  remote: string,
  options: ComponentDescriptorOptions = {}
): Promise<RemoteComponentDescriptor | null | StrictComponentDescriptorResult> {
  if (options.strict)
    return resolveStrictComponentDescriptor(federation, remote)
  return resolveComponentDescriptor(federation, remote, {
    ...options,
    get: getDescriptorFile,
  })
}
