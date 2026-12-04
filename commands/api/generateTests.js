import assert from 'assert/strict'
import {
    mkdirSync,
    mkdtempSync,
    rmSync,
    writeFileSync,
} from 'fs'
import { test } from 'node:test'
import { runOnTerminalAsync } from '../../scripts/terminal.js'

test('generation clears once and preserves the logs from every part', async t => {
    const directory = mkdtempSync('/tmp/generation')
    t.after(() => rmSync(directory, {
        force: true,
        recursive: true,
    }))
    for (const name of ['core', 'generation', 'query', 'runnable/common', 'testAlpha', 'testBeta']) {
        mkdirSync(directory + '/' + name, { recursive: true })
    }
    writeFileSync(directory + '/core/essentialParts', '')
    writeFileSync(directory + '/runnable/common/dependencies', 'testAlpha\ntestBeta\n')
    writeFileSync(directory + '/generation/order', '')
    writeFileSync(directory + '/testAlpha/part', '')
    writeFileSync(directory + '/testBeta/part', '')
    writeFileSync(directory + '/generation/process.js', 'console.log(process.argv[2])')
    writeFileSync(directory + '/query/process.js', 'console.log(process.argv[2])')
    const options = {
        env: {
            ...process.env,
            home: directory,
            isChainedGeneration: 'false',
            PATH: import.meta.dirname + ':' + process.env.PATH,
            process: 'adminApi',
            repo: 'runnable',
        },
        throwOnError: true,
    }
    const full = await runOnTerminalAsync('generate', options)
    const filtered = await runOnTerminalAsync('generate test', options)
    for (const output of [full, filtered]) {
        assert.ok(output.startsWith('\x1Bc'))
        assert.equal(output.split('\x1Bc').length, 2)
        assert.match(output, /part=testAlpha/)
        assert.match(output, /part=testBeta/)
        assert.match(output, /Generation finished; done 2/)
    }
    assert.match(full, /command=dropParts/)
    assert.doesNotMatch(filtered, /command=dropParts/)
})
