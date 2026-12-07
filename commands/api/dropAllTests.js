import assert from 'assert/strict'
import {
    mkdirSync,
    mkdtempSync,
    rmSync,
    writeFileSync,
} from 'fs'
import { test } from 'node:test'
import { runOnTerminalAsync } from '../../scripts/terminal.js'

test('database cleanup preserves captured output with and without --noClear', async t => {
    const directory = mkdtempSync('/tmp/dropAll')
    t.after(() => rmSync(directory, {
        force: true,
        recursive: true,
    }))
    mkdirSync(directory + '/query')
    writeFileSync(directory + '/query/process.js', 'console.log(process.argv[2])')
    const options = {
        cwd: import.meta.dirname,
        env: {
            ...process.env,
            home: directory,
        },
        throwOnError: true,
    }
    const standalone = await runOnTerminalAsync('./dropAll', options)
    const nested = await runOnTerminalAsync('./dropAll --noClear', options)
    assert.equal(standalone, nested)
    assert.ok(!nested.includes('\x1Bc'))
    assert.match(nested, /command=dropParts/)
})
