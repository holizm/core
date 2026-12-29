import assert from 'assert/strict'
import { spawnSync } from 'child_process'
import fs from 'fs'
import os from 'os'
import path from 'path'
import test from 'node:test'
import { fileURLToPath } from 'url'

const command = fileURLToPath(new URL('./addAllDepedencies', import.meta.url))

const createEnvironment = ({ orgRepos, remoteParts, setup }) => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'addAllDepedenciesTests'))
    const home = path.join(directory, 'home')
    const bin = path.join(directory, 'bin')
    fs.mkdirSync(home, { recursive: true })
    fs.mkdirSync(bin, { recursive: true })
    const stub = path.join(bin, 'gh')
    fs.writeFileSync(stub, `#!/usr/bin/env node
const [group, action] = process.argv.slice(2)
if (group === 'repo' && action === 'list') {
    console.log(process.env.testOrgRepos.split(' ').filter(Boolean).join('\\n'))
    process.exit(0)
}
if (group === 'api' && action.startsWith('repos/holizm/') && action.endsWith('/contents')) {
    const repo = action.slice('repos/holizm/'.length, -'/contents'.length)
    console.log(process.env.testRemoteParts.split(' ').includes(repo) ? 'true' : 'false')
    process.exit(0)
}
process.exit(1)
`, { mode: 0o755 })
    setup(home)
    return {
        directory,
        env: {
            ...process.env,
            HOME: home,
            PATH: `${bin}:${process.env.PATH}`,
            testOrgRepos: orgRepos.join(' '),
            testRemoteParts: remoteParts.join(' '),
        },
        home,
    }
}

const run = (env, args) => spawnSync(process.execPath, [command, ...args], {
    encoding: 'utf8',
    env,
})

test('adds every holizm org part except essential parts and automatically mapped runnable parts', () => {
    const { directory, env, home } = createEnvironment({
        orgRepos: ['archived', 'blog', 'courses', 'globalization', 'remoteOnly', 'settings', 'shop', 'shopLocal', 'docs'],
        remoteParts: ['remoteOnly'],
        setup: home => {
            fs.mkdirSync(`${home}/core`, { recursive: true })
            fs.writeFileSync(`${home}/core/essentialParts`, 'globalization\nsettings\n')
            fs.mkdirSync(`${home}/shop/common`, { recursive: true })
            fs.writeFileSync(`${home}/shop/common/dependencies`, 'archived\nblog\n')
            for (const part of ['blog', 'courses', 'globalization', 'settings']) {
                fs.mkdirSync(`${home}/${part}`, { recursive: true })
                fs.writeFileSync(`${home}/${part}/part`, part)
            }
            fs.mkdirSync(`${home}/shop/shopLocal`, { recursive: true })
            fs.writeFileSync(`${home}/shop/shopLocal/part`, 'shopLocal')
        },
    })
    try {
        const result = run(env, ['shop'])
        assert.equal(result.status, 0, result.stderr)
        assert.equal(
            fs.readFileSync(`${home}/shop/common/dependencies`, 'utf8'),
            'archived\nblog\ncourses\nremoteOnly\n'
        )
    }
    finally {
        fs.rmSync(directory, { force: true, recursive: true })
    }
})

test('resolves a Themes runnable to its backing runnable and excludes parts mapped from both', () => {
    const { directory, env, home } = createEnvironment({
        orgRepos: ['blog', 'shop', 'themeLocal'],
        remoteParts: [],
        setup: home => {
            fs.mkdirSync(`${home}/core`, { recursive: true })
            fs.writeFileSync(`${home}/core/essentialParts`, '')
            fs.mkdirSync(`${home}/shop/common`, { recursive: true })
            fs.mkdirSync(`${home}/shopThemes/shopLocal`, { recursive: true })
            fs.writeFileSync(`${home}/shopThemes/shopLocal/part`, 'shopLocal')
            fs.mkdirSync(`${home}/shopThemes/themeLocal`, { recursive: true })
            fs.writeFileSync(`${home}/shopThemes/themeLocal/part`, 'themeLocal')
            fs.mkdirSync(`${home}/blog`, { recursive: true })
            fs.writeFileSync(`${home}/blog/part`, 'blog')
        },
    })
    try {
        const result = run(env, ['shopThemes'])
        assert.equal(result.status, 0, result.stderr)
        assert.equal(fs.readFileSync(`${home}/shop/common/dependencies`, 'utf8'), 'blog\n')
        assert.equal(fs.existsSync(`${home}/shopThemes/common/dependencies`), false)
    }
    finally {
        fs.rmSync(directory, { force: true, recursive: true })
    }
})

test('fails clearly without a valid runnable name', () => {
    const { directory, env } = createEnvironment({
        orgRepos: ['blog'],
        remoteParts: [],
        setup: () => {},
    })
    try {
        const missing = run(env, [])
        assert.equal(missing.status, 1)
        assert.ok(missing.stderr.includes('Usage: addAllDepedencies <runnable>'))
        const unknown = run(env, ['unknown'])
        assert.equal(unknown.status, 1)
        assert.ok(unknown.stderr.includes('Runnable not found'))
    }
    finally {
        fs.rmSync(directory, { force: true, recursive: true })
    }
})
