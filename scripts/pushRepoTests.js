import assert from 'assert/strict'
import {
    chmod,
    mkdir,
    writeFile,
} from 'fs/promises'
import path from 'path'
import { test } from 'node:test'
import {
    changeSampleLine,
    createGitPushRepositories,
    git,
} from '../testing/scripts/gitPushRepositories.js'
import commitRepo from './commitRepo.js'
import pushRepo from './pushRepo.js'

await test('ort merges changes in different parts of the same file and pushes', async t => {
    const repos = await createGitPushRepositories(t)
    await changeSampleLine(repos.local, 0, 'localChange')
    await changeSampleLine(repos.incoming, 29, 'incomingChange')
    git(repos.incoming, ['push'])
    const originalWrite = process.stderr.write
    let output = ''
    process.stderr.write = chunk => {
        output += chunk
        return true
    }
    try {
        assert.equal(await pushRepo(repos.local), true)
    } finally {
        process.stderr.write = originalWrite
    }
    assert.ok(!output.includes('To '))
    const contents = git(repos.remote, ['show', 'main:sample.txt'])
    assert.ok(contents.includes('localChange') && contents.includes('incomingChange'))
    assert.equal(git(repos.local, ['log', '-1', '--format=%p']).split(' ').length, 2)
    assert.equal(git(repos.local, ['status', '--porcelain']), '')
})

await test('overlapping changes stop with unresolved files and no remote changes', async t => {
    const repos = await createGitPushRepositories(t)
    await changeSampleLine(repos.local, 0, 'localChange')
    await changeSampleLine(repos.incoming, 0, 'incomingChange')
    git(repos.incoming, ['push'])
    const remoteHead = git(repos.remote, ['rev-parse', 'main'])
    assert.equal(await pushRepo(repos.local), false)
    assert.ok(git(repos.local, ['ls-files', '--unmerged']))
    assert.throws(() => commitRepo(repos.local), /human review required/)
    assert.equal(await pushRepo(repos.local), false)
    assert.equal(git(repos.remote, ['rev-parse', 'main']), remoteHead)
})

await test('push configuration failure is reported without starting a merge', async t => {
    const repos = await createGitPushRepositories(t)
    git(repos.local, ['remote', 'remove', 'origin'])
    assert.equal(await pushRepo(repos.local), false)
    assert.equal(git(repos.local, ['status', '--porcelain']), '')
})

await test('push blocks a policies file added and deleted in outgoing commits', async t => {
    const {
        local,
        remote,
    } = await createGitPushRepositories(t)
    const remoteHead = git(remote, ['rev-parse', 'main'])
    await mkdir(path.join(local, 'site'))
    await writeFile(path.join(local, 'site/policies'), 'Generated policies')
    git(local, ['add', '-f', 'site/policies'])
    git(local, ['commit', '-m', 'add policy file'])
    git(local, ['rm', 'site/policies'])
    git(local, ['commit', '-m', 'remove policy file'])
    assert.equal(await pushRepo(local), false)
    assert.equal(git(remote, ['rev-parse', 'main']), remoteHead)
})

await test('push invokes the existing configured hook', async t => {
    const {
        local,
        remote,
    } = await createGitPushRepositories(t)
    const hooks = path.join(local, '.git/customHooks')
    await mkdir(hooks)
    const hook = path.join(hooks, 'pre-push')
    await writeFile(hook, '#!/usr/bin/env bash\nread -r localRef rest\n[[ "$localRef" != refs/heads/main ]]\n')
    await chmod(hook, 0o755)
    git(local, ['config', 'core.hooksPath', '.git/customHooks'])
    const remoteHead = git(remote, ['rev-parse', 'main'])
    await changeSampleLine(local, 0, 'localChange')
    assert.equal(await pushRepo(local), false)
    assert.equal(git(remote, ['rev-parse', 'main']), remoteHead)
})
