import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('a policy as the first argument checks the current directory', async () => {
    const directory = import.meta.dirname
    const output = await runOnTerminalAsync(`'${directory}/check' --noClear noWhereSelector`, {
        cwd: directory,
        throwOnError: true,
    })
    assert.ok(output.includes(`Checking ${directory} for noWhereSelector`))
})
