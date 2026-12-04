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
import configureContainerEngineMirrors from './configureContainerEngineMirrors.js'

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
        if (command.startsWith('mktemp ')) return candidatePath
        if (command.startsWith('dockerd ')) {
            assert.deepEqual(JSON.parse(getContent(candidatePath)), {
                'live-restore': true,
                'registry-mirrors': ['https://first.example', 'https://second.example'],
            })
        }
    })

    configureContainerEngineMirrors(mirrorPath, configurationPath, run)
    assert.equal(run.mock.callCount(), 0)

    writeFile(mirrorPath, ' https://first.example \r\n\r\nhttps://second.example\r\n')
    writeFile(configurationPath, '{"live-restore":true}')
    configureContainerEngineMirrors(mirrorPath, configurationPath, run)
    assert.deepEqual(run.mock.calls.slice(2).map(call => call.arguments[0]), [
        `dockerd --validate --config-file ${candidatePath}`,
        `install -m 0600 ${candidatePath} ${configurationPath}`,
        `rm -f -- ${candidatePath}`,
        'systemctl reload docker',
    ])
})
