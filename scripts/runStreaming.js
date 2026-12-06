import { spawn } from 'child_process'
import { stripVTControlCharacters } from 'util'

export default (command, params) => new Promise((resolve, reject) => {
    const {
        captureFailureOutput,
        cwd,
        env,
    } = params || {}
    const child = spawn(command.trim(), {
        cwd: cwd ?? process.cwd(),
        env: env ?? process.env,
        shell: true,
        stdio: captureFailureOutput ? ['inherit', 'pipe', 'pipe'] : 'inherit',
    })
    let stdout = ''
    let stderr = ''
    if (captureFailureOutput) {
        const outputLimit = 1024 * 1024
        child.stdout.setEncoding('utf8').on('data', chunk => {
            process.stdout.write(chunk)
            stdout = (stdout + chunk).slice(-outputLimit)
        })
        child.stderr.setEncoding('utf8').on('data', chunk => {
            process.stderr.write(chunk)
            stderr = (stderr + chunk).slice(-outputLimit)
        })
    }

    child.on('error', reject)
    child.on('close', (code, signal) => {
        if (code === 0) {
            resolve()
            return
        }
        const diagnostics = [stdout, stderr]
            .map(output => stripVTControlCharacters(output).trim())
            .filter(Boolean)
            .join('\n')
        reject(new Error(diagnostics || (signal ? `terminated by ${signal}` : `exit ${code}`)))
    })
})
