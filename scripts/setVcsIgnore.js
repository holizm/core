import { randomUUID } from 'crypto'
import fs from 'fs/promises'

const home = process.env.HOME
const managedStart = '# Begin core/vcsIgnore'
const managedEnd = '# End core/vcsIgnore'
const managedBlock = /^# Begin core\/vcsIgnore\r?\n[\s\S]*?^# End core\/vcsIgnore(?:\r?\n|$)/m

export default async repoDir => {
    const template = await fs.readFile(`${home}/core/vcsIgnore`, 'utf8')
    const infoDir = `${repoDir}/.git/info`
    const excludeFile = `${infoDir}/exclude`
    let destination = excludeFile
    let current = ''
    let mode
    try {
        destination = await fs.realpath(excludeFile)
        current = await fs.readFile(destination, 'utf8')
        mode = (await fs.stat(destination)).mode & 0o777
    } catch (e) {
        if (e.code !== 'ENOENT') throw e
    }

    const rules = template && !template.endsWith('\n')
        ? `${template}\n`
        : template
    let local = current
    if (managedBlock.test(current)) {
        local = current.replace(managedBlock, '')
    } else if (current === template || rules && current.startsWith(rules)) {
        local = current.slice(rules.length)
    }
    const updated = `${managedStart}\n${rules}${managedEnd}\n${local}`
    if (updated === current) return

    await fs.mkdir(infoDir, { recursive: true })
    const temporary = `${destination}.${randomUUID()}`
    try {
        await fs.writeFile(temporary, updated, {
            flag: 'wx',
            mode,
        })
        if (mode !== undefined) await fs.chmod(temporary, mode)
        await fs.rename(temporary, destination)
    } finally {
        await fs.rm(temporary, { force: true })
    }
}
