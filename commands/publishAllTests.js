import assert from 'assert/strict'
import {
    mkdirSync,
    mkdtempSync,
    rmSync,
} from 'fs'
import {
    mock,
    test,
} from 'node:test'

const calls = []
const empty = () => {}
let failingProcess

mock.module('../scripts/logger.js', {
    exports: {
        error: empty,
        errorAndExit: message => { throw new Error(message) },
        info: empty,
        warning: empty,
    },
})
mock.module('../scripts/terminal.js', {
    exports: {
        runOnTerminal: empty,
        runStreaming: async (command, { cwd }) => {
            calls.push([command, cwd])
            if (cwd === failingProcess) throw new Error('exit 1')
        },
    },
})

test('publishes APIs, panels and sites in order and stops on failure', async context => {
    const temporaryDirectory = mkdtempSync('/tmp/publishAll')
    const root = `${temporaryDirectory}/example`
    const originalArguments = process.argv
    context.after(() => {
        process.argv = originalArguments
        rmSync(temporaryDirectory, {
            force: true,
            recursive: true,
        })
    })
    for (const directory of ['site', 'siteApi', 'common', 'adminPanel', 'adminApi', 'docs', 'etl']) {
        mkdirSync(`${root}/${directory}`, { recursive: true })
    }
    context.mock.method(process, 'cwd', () => root)
    process.argv = ['node', 'publishAll', 'example.test']
    const expected = ['adminApi', 'siteApi', 'adminPanel', 'site']
        .map(process => ['publish example.test', `${root}/${process}`])

    await import('./publishAll?success')
    assert.deepEqual(calls.splice(0), expected)

    failingProcess = `${root}/siteApi`
    await assert.rejects(import('./publishAll?failure'), /Publishing siteApi failed: exit 1/)
    assert.deepEqual(calls, expected.slice(0, 2))
})
