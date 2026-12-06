import assert from 'assert/strict'
import test from 'node:test'
import runStreaming from './runStreaming.js'

test('a failing streamed build retains its standard output and error diagnostics', async () => {
    await assert.rejects(runStreaming(
        `printf 'UI validation failed\\n'; printf 'Missing export\\n' >&2; exit 1`,
        { captureFailureOutput: true },
    ), { message: 'UI validation failed\nMissing export' })
})

test('a successful streamed build resolves without reporting diagnostics', async () => {
    await runStreaming('exit 0', { captureFailureOutput: true })
})
