import { readlinkSync } from 'fs'
import { basename } from 'path'
import { getContent } from './os.js'
import { runOnTerminal } from './terminal.js'

const getApplicationName = (pid, command) => {
    try {
        return basename(readlinkSync(`/proc/${pid}/exe`).replace(/ \(deleted\)$/, ''))
    } catch (e) {
        return command
    }
}

const getMemorySnapshot = (memoryInfo, processList, getName) => {
    const total = Number(/^MemTotal:\s+(\d+) kB$/m.exec(memoryInfo)?.[1])
    const available = Number(/^MemAvailable:\s+(\d+) kB$/m.exec(memoryInfo)?.[1])
    if (!(total > 0 && available >= 0 && available <= total)) {
        throw new Error('Cannot read total and available RAM from /proc/meminfo')
    }

    const usage = new Map()
    for (const line of processList.split('\n')) {
        const match = /^\s*(\d+)\s+(\d+)\s+(.+)$/.exec(line)
        if (!match || Number(match[2]) === 0) continue
        const [, pid, rss, command] = match
        const name = getName(pid, command.trim())
        usage.set(name, (usage.get(name) ?? 0) + Number(rss))
    }
    const applications = [...usage].sort((first, second) =>
        second[1] - first[1] || first[0].localeCompare(second[0], 'en')).slice(0, 10)
    const snapshot = {
        applications,
        available,
        occupied: total - available,
        total,
    }
    return snapshot
}

export default getMemorySnapshot

export const readMemorySnapshot = () => getMemorySnapshot(
    getContent('/proc/meminfo'),
    runOnTerminal('ps -eo pid=,rss=,comm=', { throwOnError: true }),
    getApplicationName,
)
