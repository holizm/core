import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminal } from '../scripts/terminal.js'

test('dns displays the selected argument before command output', () => {
    const output = runOnTerminal(`TERM=xterm script -qec '${import.meta.dirname}/dns list' /dev/null`)
    assert.match(output, /\$ dns list\r?\n/)
    assert.ok(output.indexOf('$ dns list') < output.indexOf('Available DNS providers'))
})
