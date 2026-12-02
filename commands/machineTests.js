import assert from 'assert/strict'
import test from 'node:test'
import { stripVTControlCharacters } from 'util'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('the development machine command outputs the workstation hardware table', async () => {
    const script = new URL('./machine', import.meta.url).pathname
    const output = await runOnTerminalAsync(`'${script}'`, { throwOnError: true })
    const table = stripVTControlCharacters(output)
    assert.match(table, /^Hardware\s+Detected\s+Expected\s+Status/m)
    assert.match(table, /^BIOS date\b/m)
    assert.match(table, /^Windowing system\b/m)
})
