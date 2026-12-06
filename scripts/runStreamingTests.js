import assert from 'assert/strict'
import test from 'node:test'
import runStreaming from './runStreaming.js'

test('a failing streamed build retains its standard output and error diagnostics', async () => {
    await assert.rejects(runStreaming(
        `printf 'UI validation failed\\n'; printf '[%s_%s] Missing export\\n' MISSING EXPORT >&2; exit 1`,
        { captureFailureOutput: true },
    ), { message: 'UI validation failed\n[missingExport] Missing export' })
})

test('a successful streamed build resolves without reporting diagnostics', async () => {
    await runStreaming('exit 0', { captureFailureOutput: true })
})
