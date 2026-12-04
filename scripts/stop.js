import {
    check,
    divide,
    info,
    success,
} from './logger.js'
import matchesContainer from './matchesContainer.js'
import { runOnTerminalAsync } from './terminal.js'

const listContainers = async () => {
    const out = await runOnTerminalAsync('docker ps -a -q 2>&1')
    return (out || '')
        .split('\n')
        .map(id => id.trim())
        .filter(Boolean)
}

const getContainerName = async id => {
    const out = await runOnTerminalAsync(`docker inspect ${id} 2>&1`)
    const match = out.match(/"Name":\s*"\/([^"]+)"/i)
    return match?.[1] || ''
}

const removeContainer = async id => {
    await runOnTerminalAsync(`docker rm ${id} --force 2>&1`)
}

const removeUnusedVersionedImages = async () => {
    const images = await runOnTerminalAsync(`docker image ls --format '{{.Repository}}:{{.Tag}}'`)
    for (const image of images.split('\n')) {
        if (!/^[\w.:[\]/-]+:v?\d+(?:[._-][\w.-]*)?$/i.test(image)) continue
        const containers = await runOnTerminalAsync(`docker ps -a -q --filter 'ancestor=${image}'`, { throwOnError: true })
        if (!containers) await runOnTerminalAsync(`docker image rm -- '${image}'`)
    }
}

export default async options => {
    const params = options ?? {}
    const containers = await listContainers()
    const selector = params.containerName || params.pattern || 'all'

    let found = false

    for (const id of containers) {
        const name = await getContainerName(id)

        if (!matchesContainer(name, params)) {
            continue
        }

        if (!found) {
            divide()
            info(`Stopping ${selector} ...`)
            divide()
            found = true
        }

        await removeContainer(id)
        check(name)
    }

    if (!params.containerName) {
        if (found) await runOnTerminalAsync('docker system prune --force 2>&1')
        if (found || !params.pattern) await removeUnusedVersionedImages()
    }

    if (!found) return

    divide()
    success(`Stopped ${selector}`)
    divide()
}
