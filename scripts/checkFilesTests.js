import assert from 'assert/strict'
import {
    mkdtempSync,
    rmSync,
    writeFileSync,
} from 'fs'
import test from 'node:test'
import { runOnTerminalAsync } from './terminal.js'

test('checks multiple targets once and reports findings from every file', async t => {
    const directory = mkdtempSync('/tmp/checkFiles')
    t.after(() => rmSync(directory, {
        force: true,
        recursive: true,
    }))
    const first = directory + '/first.js'
    const second = directory + '/second file.js'
    for (const file of [first, second]) {
        writeFileSync(file, 'const title = "Title"\n')
    }
    const command = `node '${import.meta.dirname}/checkFiles.js' '${first}' '${second}' '${first}'`
    const output = await runOnTerminalAsync(`${command}; printf 'exit=%s\\n' "$?"`, { throwOnError: true })
    assert.equal(output.split('Single Quote').length - 1, 2)
    assert.ok(output.includes(first))
    assert.ok(output.includes(second))
    assert.ok(output.endsWith('exit=1'))
})
