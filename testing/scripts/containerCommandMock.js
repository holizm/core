#!/usr/bin/env node

import {
    appendFileSync,
    readFileSync,
} from 'fs'

const args = process.argv.slice(2)
const containers = JSON.parse(readFileSync(process.env.dockerContainersPath, 'utf8'))
appendFileSync(process.env.dockerCallsPath, `${JSON.stringify(args)}\n`)

if (args[0] === 'ps') {
    for (const [index, name] of containers.entries()) {
        console.log(JSON.stringify({ ID: (index + 1).toString(16).padStart(64, '0'), Names: name }))
    }
}
else if (args[0] === 'inspect') {
    const name = containers[Number.parseInt(args.at(-1), 16) - 1]
    const process = name?.replace(/^holism/, '').replace(/^[A-Z]/, x => x.toLowerCase())
    console.log(JSON.stringify(name === 'holismAdminPreview' ? null : {
        'com.docker.compose.project.config_files': name === 'HolismAdminApi' ? '/Temp/Holism/AdminApi/DockerCompose.yml' : `/tmp/holism/${process}/compose.yaml`,
        'com.docker.compose.project': name === 'HolismAdminApi' ? 'holism-adminapi' : `holism-${process.toLowerCase()}`,
        'com.docker.compose.service': 'api',
    }))
}
else if (args[0] !== 'rm') {
    process.exitCode = 1
}
