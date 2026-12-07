#!/usr/bin/env node

import {
    exec,
    execSync,
} from 'child_process'
import { promisify } from 'util'
import {
    error,
    errorAndExit,
    getStack,
} from './logger.js'
import { recordTiming } from './timing.js'

const execAsync = promisify(exec)

export { default as clearKeepingLastCommand } from './clearKeepingLastCommand.js'

export const runOnTerminal = (command, params) => {
    if (!command) {
        errorAndExit(`Command is empty`, getStack())
    }
    const {
        hideErrors,
        show,
        splitLines,
        throwOnError,
    } = params || {}
    const trimmed = command.trim()
    const startedAt = process.hrtime.bigint()

    let stdout = ''
    let stderr = ''

    try {
        const buffer = execSync(trimmed, {
            encoding: 'buffer',
            shell: true,
            stdio: ['ignore', 'pipe', 'pipe'],
            windowsHide: true,
        })

        stdout = buffer.toString()

        if (show) {
            process.stdout.write(stdout)
        }

    } catch (e) {
        if (e.stdout) {
            stdout = e.stdout.toString()
        }
        if (e.stderr) {
            stderr = e.stderr.toString()
        }

        if (show && stdout) process.stdout.write(stdout)
        if (show && stderr && !hideErrors) process.stderr.write(stderr)

        const msg = (stderr || e.message || String(e)).trim()
        if (!hideErrors && show) {
            error(msg)
        }
        if (throwOnError) {
            throw new Error(msg)
        }
    }
    finally {
        recordTiming(`terminal: ${trimmed}`, Number(process.hrtime.bigint() - startedAt) / 1e6)
    }
    const result = `${stdout}${stderr}`.trim()
    if (splitLines) {
        return result.split('\n')
    }

    return result
}

export const runOnTerminalAsync = async (command, opts) => {
    const {
        cwd,
        env,
        maxBuffer,
        throwOnError,
        timeoutMs,
    } = opts || {}

    const trimmed = command.trim()
    const startedAt = process.hrtime.bigint()

    try {
        const {
            stderr,
            stdout,
        } = await execAsync(trimmed, {
            cwd: cwd ?? process.cwd(),
            env: env ?? process.env,
            maxBuffer: maxBuffer ?? 1024 * 1024 * 20,
            shell: true,
            timeout: timeoutMs,
        })
        return `${stdout || ''}${stderr || ''}`.trim()
    } catch (e) {
        const msg = (e.stderr || e.stdout || e.message || String(e)).trim()
        error(msg)
        if (throwOnError) {
            throw msg
        }
        return ''
    }
    finally {
        recordTiming(`terminal: ${trimmed}`, Number(process.hrtime.bigint() - startedAt) / 1e6)
    }
}

export { default as runStreaming } from './runStreaming.js'
