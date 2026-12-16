import { execFileSync } from 'child_process'
import {
    mkdtemp,
    readFile,
    rm,
    writeFile,
} from 'fs/promises'
import { tmpdir } from 'os'
import path from 'path'

export const git = (repo, args) => execFileSync('git', ['-C', repo, ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
}).trim()
const configure = repo => {
    git(repo, ['config', 'user.name', 'Git test'])
    git(repo, ['config', 'user.email', 'gitTest@example.invalid'])
    git(repo, ['config', 'commit.gpgsign', 'false'])
}
export const createGitPushRepositories = async t => {
    const directory = await mkdtemp(path.join(tmpdir(), 'gitPush'))
    t.after(() => rm(directory, {
        force: true,
        recursive: true,
    }))
    const remote = path.join(directory, 'remote.git')
    const local = path.join(directory, 'local')
    const incoming = path.join(directory, 'incoming')
    git(directory, ['init', '--bare', '--initial-branch=main', remote])
    git(directory, ['clone', remote, local])
    configure(local)
    const lines = Array.from({ length: 30 }, (_, index) => `line ${index}`)
    await writeFile(path.join(local, 'sample.txt'), lines.join('\n'))
    git(local, ['add', '.'])
    git(local, ['commit', '-m', 'base'])
    git(local, ['push', '-u', 'origin', 'main'])
    git(directory, ['clone', remote, incoming])
    configure(incoming)
    git(local, ['config', 'pull.rebase', 'true'])
    git(local, ['config', 'pull.ff', 'only'])
    const repositories = {
        incoming,
        local,
        remote,
    }
    return repositories
}
export const changeSampleLine = async (repo, index, value) => {
    const file = path.join(repo, 'sample.txt')
    const lines = (await readFile(file, 'utf8')).split('\n')
    lines[index] = value
    await writeFile(file, lines.join('\n'))
    git(repo, ['commit', '-am', value])
}
