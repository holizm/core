import {
    check,
    divide,
    info,
    success,
} from './logger.js'
import matchesContainer from './matchesContainer.js'
import { runOnTerminalAsync } from './terminal.js'

export default async options => {
    const params = options ?? {}
    const selector = params.containerName || params.pattern || 'all'
    const containers = await runOnTerminalAsync(
        `docker ps -a --no-trunc --format '{"ID":{{json .ID}},"Names":{{json .Names}}}'`,
        { throwOnError: true },
    )
    let found = false

    for (const line of containers.split('\n').filter(Boolean)) {
        const {
            ID,
            Names,
        } = JSON.parse(line)
        if (!matchesContainer(Names, params)) continue
        if (!/^[a-f0-9]{64}$/.test(ID)) throw new Error('Invalid Docker container ID')

        const metadata = await runOnTerminalAsync(
            `docker inspect --format '{{json .Config.Labels}}' ${ID}`,
            { throwOnError: true },
        )
        const labels = JSON.parse(metadata) ?? {}
        const composePath = labels['com.docker.compose.project.config_files']
        const match = /^\/tmp\/([\w.-]+)\/([\w.-]+)\/compose\.yaml$/.exec(composePath)
        if (!match) continue

        const [, repo, process] = match
        const project = `${repo}-${process === 'cacheServer' ? 'cache-server' : process}`.toLowerCase()
        if (labels['com.docker.compose.project'] !== project || !labels['com.docker.compose.service']) continue

        if (!found) {
            divide()
            info(`Stopping ${selector} ...`)
            divide()
            found = true
        }

        await runOnTerminalAsync(`docker rm ${ID} --force`, { throwOnError: true })
        check(Names)
    }

    if (!found) return

    divide()
    success(`Stopped ${selector}`)
    divide()
}
