import assert from 'assert/strict'
import {
    mkdir,
    mkdtemp,
    rm,
    writeFile,
} from 'fs/promises'
import { tmpdir } from 'os'
import path from 'path'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('reclones the original GitHub repository from its parent and enters the replacement', async () => {
    const directory = await mkdtemp(path.join(tmpdir(), 'recloneTests'))
    try {
        const checkout = path.join(directory, 'different name')
        await mkdir(checkout)
        await writeFile(path.join(checkout, 'old'), 'old')
        await writeFile(path.join(directory, 'clone'), [
            '#!/usr/bin/env bash',
            '[[ $PWD == "$expectedParent" && ! -e $cloneDestination ]] || exit 1',
            '[[ $1 == ExampleOrg && $2 == siteThemes ]] || exit 1',
            'git init -q "$cloneDestination" || exit 1',
            'git -C "$cloneDestination" remote add origin "git@github.com:$1/$2.git"',
        ].join('\n'), { mode: 0o755 })
        const reclone = path.join(import.meta.dirname, 'reclone')
        const script = [
            'git init -q',
            'git remote add origin git@github.com:ExampleOrg/siteThemes.git',
            'mkdir nested',
            '(cd nested && source "$1") >/dev/null 2>&1 && exit 1',
            'test -f old',
            'source "$1"',
            'test ! -e old',
            'pwd -P',
        ].join('\n')
        const output = await runOnTerminalAsync(`bash -ec '${script}' bash '${reclone}'`, {
            cwd: checkout,
            env: {
                ...process.env,
                expectedParent: directory,
                PATH: `${directory}:${process.env.PATH}`,
            },
            throwOnError: true,
        })
        assert.equal(output, checkout)
    }
    finally {
        await rm(directory, {
            force: true,
            recursive: true,
        })
    }
})
