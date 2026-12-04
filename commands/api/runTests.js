import assert from 'assert/strict'
import { test } from 'node:test'
import { runOnTerminalAsync } from '../../scripts/terminal.js'

test('importing the API runner leaves the terminal output intact', async () => {
    const output = await runOnTerminalAsync('node --input-type=module -e "await import(\'./run\'); console.log(\'ready\')"', {
        cwd: import.meta.dirname,
        throwOnError: true,
    })
    assert.equal(output, 'ready')
})
