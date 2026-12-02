import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('the development machine command outputs the workstation hardware table', async () => {
    const script = new URL('./machine', import.meta.url).pathname
    const output = await runOnTerminalAsync(`'${script}'`, { throwOnError: true })
    assert.match(output, /^Hardware\s+Detected\s+Expected\s+Status/m)
    assert.match(output, /^BIOS date\b/m)
    assert.match(output, /^Windowing system\b/m)
})
