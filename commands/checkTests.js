import assert from 'assert/strict'
import { spawnSync } from 'child_process'
import {
    mkdirSync,
    mkdtempSync,
    rmSync,
    writeFileSync,
} from 'fs'
import os from 'os'
import path from 'path'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('check clears by default and preserves output when explicitly requested', t => {
    const command = path.join(import.meta.dirname, 'check')
    const directory = mkdtempSync(path.join(os.tmpdir(), 'checkCommand'))
    t.after(() => rmSync(directory, {
        force: true,
        recursive: true,
    }))
    const target = path.join(directory, 'example file.js')
    const secondTarget = path.join(directory, 'another file.js')
    writeFileSync(target, '')
    writeFileSync(secondTarget, '')
    const script = `clear() { printf 'terminalCleared\\n'; }
node() { shift; printf 'checked:%s\\n' "$@"; }
export -f clear node
bash "$@"`
    for (const flags of [[], ['--noClear']]) {
        const result = spawnSync('bash', [
            '-c',
            script,
            'checkTests',
            command,
            target,
            secondTarget,
            ...flags,
        ], { encoding: 'utf8' })
        assert.equal(result.status, 0, result.stderr)
        assert.equal(result.stdout.includes('terminalCleared\n'), flags.length === 0)
        assert.ok(result.stdout.includes(`checked:${target}\n`))
        assert.ok(result.stdout.includes(`checked:${secondTarget}\n`))
    }
})

test('check returns the checker failure status after printing its footer', () => {
    const script = `node() { return 7; }
export -f node
bash "$@"`
    const result = spawnSync('bash', [
        '-c',
        script,
        'checkTests',
        path.join(import.meta.dirname, 'check'),
        import.meta.filename,
        '--noClear',
    ], { encoding: 'utf8' })
    assert.equal(result.status, 7, result.stderr)
})

test('refusing to check the filesystem root returns failure', () => {
    const result = spawnSync('bash', [
        path.join(import.meta.dirname, 'check'),
        '/',
        '--noClear',
    ], { encoding: 'utf8' })
    assert.equal(result.status, 1)
})

test('checks matching source files and succeeds when a search has no matches', async t => {
    const directory = mkdtempSync(path.join(os.tmpdir(), 'checkSearch'))
    t.after(() => rmSync(directory, {
        force: true,
        recursive: true,
    }))
    const locations = [
        'explicit.js',
        'first/target.js',
        'second/target with space.js',
        'node_modules/example/target.js',
        'vendor/example/target.js',
        'nested/AGENTS.md',
    ]
    for (const location of locations) {
        const file = path.join(directory, location)
        mkdirSync(path.dirname(file), { recursive: true })
        writeFileSync(file, 'const title = "Title"\n')
    }
    const command = `'${import.meta.dirname}/check' --noClear explicit.js 'target*.js' AGENTS.md`
    const output = await runOnTerminalAsync(`${command}; printf 'exit=%s\\n' "$?"`, { cwd: directory })
    for (const location of locations.slice(0, 3)) assert.ok(output.includes(path.join(directory, location)))
    assert.match(output, /Checking 3 paths/)
    assert.match(output, /No files matched AGENTS\.md/)
    assert.match(output, /exit=1$/)

    const emptyResult = await runOnTerminalAsync(`'${import.meta.dirname}/check' --noClear 'missingCheckSearchTarget.*'`, {
        cwd: directory,
        throwOnError: true,
    })
    assert.equal(emptyResult, 'No files matched missingCheckSearchTarget.*')
})
