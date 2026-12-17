import { execFileSync } from 'child_process'
import findRepos from './findRepos.js'
import isFile from './isFile.js'
import {
    divide,
    error,
    info,
    warning,
} from './logger.js'
import { runStreaming } from './terminal.js'

const quote = value => `'${value.replaceAll(`'`, `'\\''`)}'`

const getRepoStatus = (repoPath, files) => {
    const git = (...args) => execFileSync('git', ['-C', repoPath, ...args], {
        encoding: 'utf8',
        stdio: 'pipe',
    })
    const status = git('status', '--porcelain=v1', '--branch').trimEnd()
    const [branch, ...changes] = status.split('\n')
    const porcelain = changes.join('\n')
    const diverged = /ahead \d+, behind/.test(branch)
    const ahead = /ahead \d+/.test(branch)
    const type = porcelain ? 'dirty' : diverged ? 'diverged' : ahead ? 'ahead' : 'clean'
    if (type === 'clean') {
        const result = {
            repo: repoPath,
            type,
        }
        return result
    }

    if (porcelain) {
        info(repoPath)
        console.log(porcelain)
    }
    else warning(`${diverged ? 'Sync' : 'Push'} ${repoPath}`)
    divide()

    const changed = porcelain
        ? [
            ...git('diff', '--name-only', '-z').split('\0'),
            ...git('diff', '--cached', '--name-only', '-z').split('\0'),
            ...git('ls-files', '--others', '--exclude-standard', '-z').split('\0'),
        ]
        : []
    const committed = ahead
        ? git('diff', '--name-only', '-z', '@{upstream}...HEAD').split('\0')
        : []
    for (const file of [...changed, ...committed]) {
        if (!file) continue
        const filePath = `${repoPath}/${file}`
        if (isFile(filePath)) files.add(filePath)
    }

    const result = {
        porcelain,
        repo: repoPath,
        type,
    }
    return result
}

export default async searches => {
    const files = new Set()
    const repositories = [...new Set(searches.flatMap(findRepos))]
    const statuses = repositories.map(repo => {
        try {
            return getRepoStatus(repo, files)
        }
        catch (e) {
            error(`Skipping ${repo} — ${e.message}`)
            const result = {
                repo,
                type: 'error',
            }
            return result
        }
    })
    if (files.size) {
        const check = quote(`${process.env.HOME}/core/commands/check`)
        try {
            await runStreaming(`${check} --noClear ${[...files].map(quote).join(' ')}`)
        }
        catch (e) {
            error(e.message)
        }
    }
    return statuses
}
