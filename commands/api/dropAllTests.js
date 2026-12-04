import assert from 'assert/strict'
import {
    mkdirSync,
    mkdtempSync,
    rmSync,
    writeFileSync,
} from 'fs'
import { test } from 'node:test'
import { runOnTerminalAsync } from '../../scripts/terminal.js'

test('database cleanup clears only when requested by the standalone command', async t => {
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
    assert.ok(standalone.startsWith('\x1Bc'))
    assert.equal(standalone.slice(2).trim(), nested)
    assert.ok(!nested.includes('\x1Bc'))
    assert.match(nested, /command=dropParts/)
})
