import path from 'path'
import { existsSync } from 'fs'

const policyRunner = path.resolve(import.meta.dirname, '../../policies/run.js')
let runNumber = 0
let output = ''
let error = ''

process.stdout.write = chunk => {
    output += chunk.toString()
    return true
}

process.stderr.write = chunk => {
    error += chunk.toString()
    return true
}

process.on('message', async message => {
    if (message.type === 'stop') {
        process.exitCode = 0
        process.disconnect()
        return
    }
    output = ''
    error = ''
    process.exitCode = 0
    process.argv[2] = message.file
    process.argv[3] = message.policy
    if (!existsSync(message.file) || ['AGENTS.md', 'lock.json', 'report'].includes(path.basename(message.file)) || message.file.includes('/policies/')) {
        process.send({
            code: 0,
            error,
            output,
            type: 'done',
        })
        return
    }
    try {
        const { policyBreaches } = await import(`${policyRunner}?run=${runNumber++}`)
        process.send({
            breaches: [...(policyBreaches ?? [])],
            code: process.exitCode || 0,
            error,
            output,
            type: 'done',
        })
    }
    catch (e) {
        process.send({
            code: 1,
            error: `${error}${e.stack || e}\n`,
            output,
            type: 'done',
        })
    }
})
