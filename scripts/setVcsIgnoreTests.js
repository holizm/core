import assert from 'assert/strict'
import { execFileSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import path from 'path'
import test from 'node:test'

const setup = async t => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'vcsIgnore'))
    t.after(() => fs.rmSync(home, {
        force: true,
        recursive: true,
    }))
    fs.mkdirSync(path.join(home, 'core'))
    const template = path.join(home, 'core', 'vcsIgnore')
    fs.writeFileSync(template, 'node_modules\n')
    const repo = path.join(home, 'shop')
    fs.mkdirSync(repo)
    const previousHome = process.env.HOME
    process.env.HOME = home
    let setVcsIgnore
    try {
        const module = await import(`./setVcsIgnore.js?home=${encodeURIComponent(home)}`)
        setVcsIgnore = module.default
    }
    finally {
        process.env.HOME = previousHome
    }
    const exclude = path.join(repo, '.git', 'info', 'exclude')
    return {
        exclude,
        repo,
        setVcsIgnore,
        template,
    }
}

test('creates the managed rules for a new checkout', async t => {
    const {
        exclude,
        repo,
        setVcsIgnore,
    } = await setup(t)
    await setVcsIgnore(repo)
    assert.equal(fs.readFileSync(exclude, 'utf8'), '# Begin core/vcsIgnore\nnode_modules\n# End core/vcsIgnore\n')
})

test('replaces managed rules and preserves local Git exceptions without rewriting identical content', async t => {
    const {
        exclude,
        repo,
        setVcsIgnore,
        template,
    } = await setup(t)
    const git = args => execFileSync('git', ['-C', repo, ...args], {
        encoding: 'utf8',
        env: {
            ...process.env,
            GIT_CONFIG_GLOBAL: '/dev/null',
            GIT_CONFIG_NOSYSTEM: '1',
        },
    })
    git(['init', '-q'])
    fs.mkdirSync(path.dirname(exclude), { recursive: true })
    const oldRules = 'obsolete.log\ndraft-*.cache\n*.tmp\n'
    const localRules = '# My rules\n!/keep.tmp\n/private.log'
    fs.writeFileSync(template, oldRules)
    fs.writeFileSync(exclude, oldRules + localRules)
    await setVcsIgnore(repo)

    const newRules = 'draft-*.out\n*.tmp\nadded.log\n'
    fs.writeFileSync(template, newRules)
    await setVcsIgnore(repo)
    const expected = '# Begin core/vcsIgnore\n' + newRules + '# End core/vcsIgnore\n' + localRules
    assert.equal(fs.readFileSync(exclude, 'utf8'), expected)
    for (const file of ['obsolete.log', 'draft-page.cache', 'draft-page.out', 'scratch.tmp', 'keep.tmp', 'private.log', 'added.log']) {
        fs.writeFileSync(path.join(repo, file), '')
    }
    assert.equal(git(['ls-files', '--others', '--exclude-standard']), 'draft-page.cache\nkeep.tmp\nobsolete.log\n')

    fs.utimesSync(exclude, 1, 1)
    const before = fs.statSync(exclude)
    await setVcsIgnore(repo)
    const after = fs.statSync(exclude)
    assert.equal(after.mtimeMs, before.mtimeMs)
    assert.equal(after.ino, before.ino)
    assert.equal(fs.readFileSync(exclude, 'utf8'), expected)
})

test('preserves unrecognized unmarked content verbatim', async t => {
    const {
        exclude,
        repo,
        setVcsIgnore,
    } = await setup(t)
    fs.mkdirSync(path.dirname(exclude), { recursive: true })
    const localRules = '# Older checkout\r\n*.local\r\n!keep.local'
    fs.writeFileSync(exclude, localRules)
    await setVcsIgnore(repo)
    assert.equal(fs.readFileSync(exclude, 'utf8'), '# Begin core/vcsIgnore\nnode_modules\n# End core/vcsIgnore\n' + localRules)
})
