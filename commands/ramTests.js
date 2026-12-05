import assert from 'assert/strict'
import test from 'node:test'
import { runOnTerminalAsync } from '../scripts/terminal.js'

test('ram prints system memory and ranked application memory', async () => {
    const output = await runOnTerminalAsync(`'${import.meta.dirname}/ram'`, { throwOnError: true })
    assert.match(output, /System RAM[\s\S]*Total[\s\S]*Free \(available\)[\s\S]*Occupied/)
    const applications = output.split('\n\n')[1]
    assert.match(applications, /Top 10 applications.*RAM \(RSS\)/)
    const rows = applications.split('\n').slice(2)
    assert.ok(rows.length > 0 && rows.length <= 10)
})

test('ram provides command help', async () => {
    const output = await runOnTerminalAsync(`'${import.meta.dirname}/ram' --help`, { throwOnError: true })
    assert.match(output, /^Usage: ram/)
})
