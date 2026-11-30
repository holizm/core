import assert from 'assert/strict'
import {
    mkdir,
    mkdtemp,
    readFile,
    rm,
    writeFile,
} from 'fs/promises'
import { tmpdir } from 'os'
import path from 'path'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('extends the default clone timeout only for siteThemes', async () => {
    const directory = await mkdtemp(path.join(tmpdir(), 'cloneTests'))
    try {
        await mkdir(path.join(directory, 'core'))
        await writeFile(path.join(directory, 'core', 'vcsIgnore'), '')
        const log = path.join(directory, 'timeouts')
        await writeFile(path.join(directory, 'timeout'), [
            '#!/bin/sh',
            'printf "%s %s %s\\n" "$1" "$3" "$4" >> "$cloneTestLog"',
            'printf "success\\n"',
        ].join('\n'), { mode: 0o755 })
        const command = path.join(import.meta.dirname, 'clone')
        for (const [repo, override] of [['siteThemes', ''], ['otherRepo', ''], ['sitethemes', '60']]) {
            await runOnTerminalAsync(`${command} holizm ${repo}`, {
                env: {
                    ...process.env,
                    cloneTestLog: log,
                    GitTimeout: override,
                    HOME: directory,
                    PATH: `${directory}:${process.env.PATH}`,
                    TERM: 'dumb',
                },
                throwOnError: true,
            })
        }
        assert.deepEqual((await readFile(log, 'utf8')).trim().split('\n'), [
            '15 repo view',
            '120 repo clone',
            '15 repo view',
            '15 repo clone',
            '60 repo view',
            '60 repo clone',
        ])
    }
    finally {
        await rm(directory, {
            force: true,
            recursive: true,
        })
    }
})
