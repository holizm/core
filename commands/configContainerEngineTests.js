import assert from 'assert/strict'
import {
    mkdtempSync,
    rmSync,
} from 'fs'
import test from 'node:test'
import {
    getContent,
    writeFile,
} from '../scripts/os.js'
import configContainerEngine from './configContainerEngine'

test('validates the generated daemon configuration before installing and reloading it', context => {
    const directory = mkdtempSync('/tmp/containerEngineMirrorsTests.')
    context.after(() => rmSync(directory, {
        force: true,
        recursive: true,
    }))
    const candidatePath = `${directory}/candidate`
    const configurationPath = `${directory}/configuration`
    const mirrorPath = `${directory}/mirrors`
    const run = context.mock.fn(command => {
        if (command.startsWith('find ')) return String(process.getuid())
        if (command.startsWith('mktemp ')) return candidatePath
        if (command.startsWith('dockerd ')) {
            assert.deepEqual(JSON.parse(getContent(candidatePath)), {
                'live-restore': true,
                'registry-mirrors': ['https://first.example', 'https://second.example'],
            })
        }
    })

    writeFile(mirrorPath, ' https://first.example \r\n\r\nhttps://second.example\r\n')
    writeFile(configurationPath, '{"live-restore":true}')
    configContainerEngine(mirrorPath, configurationPath, run)
    assert.deepEqual(run.mock.calls.slice(2).map(call => call.arguments[0]), [
        `dockerd --validate --config-file ${candidatePath}`,
        `install -m 0600 ${candidatePath} ${configurationPath}`,
        `rm -f -- ${candidatePath}`,
        'systemctl reload docker',
    ])
})

test('reports the missing mirror file without running any commands', context => {
    const directory = mkdtempSync('/tmp/containerEngineMirrorsTests.')
    context.after(() => rmSync(directory, { recursive: true }))
    const mirrorPath = `${directory}/mirrors`
    const run = context.mock.fn()

    const expectedError = { message: `Container engine mirror file is missing at ${mirrorPath}.` }
    assert.throws(() => configContainerEngine(mirrorPath, `${directory}/configuration`, run), expectedError)
    assert.equal(run.mock.callCount(), 0)
})
