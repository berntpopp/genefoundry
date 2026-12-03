import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

import { syncFleetProvenance } from '../scripts/sync-fleet-provenance.mjs'

function makeProvenance(backends) {
  return {
    fleet: {
      total_backends: backends.length,
      total_tools: backends.reduce((sum, b) => sum + b.tools.length, 0)
    },
    backends
  }
}

test('write mode updates provenance before importing servers.ts so new backends do not deadlock', async () => {
  const workdir = mkdtempSync(join(tmpdir(), 'genefoundry-sync-provenance-'))
  try {
    const provenancePath = join(workdir, 'fleet-provenance.json')
    const serversPath = join(workdir, 'servers.ts')
    const routerFile = join(workdir, 'router-provenance.json')

    // Stale on-disk provenance only has alpha; servers.ts already references beta.
    writeFileSync(
      provenancePath,
      JSON.stringify(makeProvenance([{ namespace: 'alpha', tools: [{ name: 't1' }] }]), null, 2)
    )
    writeFileSync(
      serversPath,
      [
        "import provenance from './fleet-provenance.json' with { type: 'json' }",
        'const counts = Object.fromEntries(provenance.backends.map((b) => [b.namespace, b.tools.length]))',
        'function getToolCount(ns: string): number {',
        '  if (typeof counts[ns] !== "number") throw new Error(`Missing tool count for ${ns}`)',
        '  return counts[ns]',
        '}',
        'export const SERVERS = [',
        "  { namespace: 'beta', tools: getToolCount('beta') },",
        "  { namespace: 'alpha', tools: getToolCount('alpha') }",
        ']',
        'export const SERVER_COUNT = SERVERS.length',
        'export const TOOL_COUNT = SERVERS.reduce((sum, s) => sum + s.tools, 0)'
      ].join('\n')
    )
    const fresh = makeProvenance([
      { namespace: 'alpha', tools: [{ name: 't1' }] },
      { namespace: 'beta', tools: [{ name: 't2' }, { name: 't3' }] }
    ])
    writeFileSync(routerFile, JSON.stringify(fresh, null, 2))

    await syncFleetProvenance({
      checkOnly: false,
      routerFile,
      provenancePath,
      serversPath
    })

    const written = JSON.parse(readFileSync(provenancePath, 'utf8'))
    assert.equal(written.fleet.total_backends, 2)
    assert.equal(written.fleet.total_tools, 3)
  } finally {
    rmSync(workdir, { recursive: true, force: true })
  }
})

test('write mode validates payload before overwriting on-disk provenance', async () => {
  const workdir = mkdtempSync(join(tmpdir(), 'genefoundry-sync-invalid-'))
  try {
    const provenancePath = join(workdir, 'fleet-provenance.json')
    const routerFile = join(workdir, 'bad-provenance.json')
    const original = JSON.stringify(
      makeProvenance([{ namespace: 'alpha', tools: [{ name: 't1' }] }]),
      null,
      2
    )
    writeFileSync(provenancePath, original)
    writeFileSync(
      routerFile,
      JSON.stringify({ fleet: { total_backends: 99, total_tools: 1 }, backends: [] })
    )

    await assert.rejects(
      syncFleetProvenance({ checkOnly: false, routerFile, provenancePath }),
      /total_backends/
    )
    assert.equal(readFileSync(provenancePath, 'utf8'), original)
  } finally {
    rmSync(workdir, { recursive: true, force: true })
  }
})
