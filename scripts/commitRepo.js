import { execFileSync } from 'child_process'
import path from 'path'
import { info } from './logger.js'

const localFiles = new Set(['AGENTS.md', 'policies'])

export default repo => {
    const args = ['-C', repo]
    const options = { encoding: 'utf8' }
    const porcelain = execFileSync('git', [...args, 'status', '--porcelain'], options)
    const trackedFiles = execFileSync('git', [...args, 'ls-files', '-z'], options)
        .split('\0')
        .filter(file => localFiles.has(path.basename(file)))
    if (!porcelain.trim() && !trackedFiles.length) return false
    const unmerged = execFileSync('git', [...args, 'ls-files', '--unmerged'], options)
    if (unmerged.trim()) throw new Error(`Unresolved conflicts in ${repo}; human review required`)

    info(`Committing ${repo}`)
    execFileSync('git', [...args, 'add', '.', ':(exclude,glob)**/policies'], { stdio: 'inherit' })
    const stagedLocalFiles = execFileSync('git', [...args, 'ls-files', '-z'], options)
        .split('\0')
        .filter(file => localFiles.has(path.basename(file)))
    if (stagedLocalFiles.length) {
        execFileSync('git', [...args, 'rm', '--cached', '-f', '--', ...stagedLocalFiles], { stdio: 'inherit' })
    }
    const staged = execFileSync('git', [...args, 'diff', '--cached', '--name-only'], options)
    if (!staged.trim()) return false
    execFileSync('git', [...args, 'commit', '-S', '-m', 'committed by script'], { stdio: 'inherit' })
    return true
}
