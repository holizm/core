import assert from 'assert/strict'
import {
    mkdtempSync,
    mkdirSync,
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
    writeFileSync(first, 'const title = "Title"\n')
    writeFileSync(second, 'const title = "Title"\nconst first = { a: 1, b: 2 }\nconst second = { a: 1, b: 2 }\n')
    const command = `node '${import.meta.dirname}/checkFiles.js' '${first}' '${second}' '${first}'`
    const output = await runOnTerminalAsync(`${command}; printf 'exit=%s\\n' "$?"`, { throwOnError: true })
    assert.ok(output.includes(first))
    assert.ok(output.includes(second))
    assert.match(output, /\| Policy\s+\| Breaches \|/)
    assert.match(output, /\| Property Formatting\s+\|\s+2 \|/)
    assert.match(output, /\| Single Quote\s+\|\s+2 \|/)
    assert.ok(output.indexOf('| Policy') > output.lastIndexOf(second))
    assert.ok(output.endsWith('exit=1'))
})

test('checks only the named policy throughout a directory', async t => {
    const directory = mkdtempSync('/tmp/checkFiles')
    t.after(() => rmSync(directory, {
        force: true,
        recursive: true,
    }))
    const nested = directory + '/nested'
    mkdirSync(nested)
    const first = directory + '/first.js'
    const second = nested + '/second.js'
    const content = 'const item = { a: 1, title: "Title" }\n'
    writeFileSync(first, content)
    writeFileSync(second, content)
    const command = `bash '${import.meta.dirname}/../commands/check' --noClear '${directory}' 'Single Quote'`
    const output = await runOnTerminalAsync(`${command}; printf 'exit=%s\\n' "$?"`, { throwOnError: true })
    assert.ok(output.includes(first))
    assert.ok(output.includes(second))
    assert.match(output, /\| Single Quote\s+\|\s+2 \|/)
    assert.doesNotMatch(output, /Property Formatting/)
    assert.ok(output.endsWith('exit=1'))
})
