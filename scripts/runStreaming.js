import { spawn } from 'child_process'
import { createInterface } from 'readline'
import { stripVTControlCharacters } from 'util'
import camelize from './camelize.js'

const captureOutput = (input, output) => {
    const outputLimit = 1024 * 1024
    let captured = ''
    createInterface({ input }).on('line', line => {
        const diagnostic = line.replace(/^\[([A-Z]+(?:_[A-Z]+)+)\](?= )/,
            (label, code) => `[${camelize(code.toLowerCase())}]`)
        output.write(`${diagnostic}\n`)
        captured = `${captured}${diagnostic}\n`.slice(-outputLimit)
    })
    return () => captured
}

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
    const stdout = captureFailureOutput && captureOutput(child.stdout, process.stdout)
    const stderr = captureFailureOutput && captureOutput(child.stderr, process.stderr)

    child.on('error', reject)
    child.on('close', (code, signal) => {
        if (code === 0) {
            resolve()
            return
        }
        const diagnostics = [stdout, stderr]
            .filter(Boolean)
            .map(read => stripVTControlCharacters(read()).trim())
            .filter(Boolean)
            .join('\n')
        reject(new Error(diagnostics || (signal ? `terminated by ${signal}` : `exit ${code}`)))
    })
})
