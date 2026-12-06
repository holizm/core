import assert from 'assert/strict'
import {
    mkdirSync,
    mkdtempSync,
    rmSync,
    writeFileSync,
} from 'fs'
import test from 'node:test'
import { runOnTerminalAsync } from '../../scripts/terminal.js'

test('insertTranslations runs with the selected admin API process context', async t => {
    const home = mkdtempSync('/tmp/insertTranslations')
    t.after(() => rmSync(home, {
        force: true,
        recursive: true,
    }))
    mkdirSync(`${home}/query`)
    writeFileSync(`${home}/query/insertTranslations.js`, 'console.log(process.env.pm_exec_path)')
    const apiProcessPath = `${home}/sample/adminApi`
    const output = await runOnTerminalAsync('./insertTranslations', {
        cwd: import.meta.dirname,
        env: {
            ...process.env,
            apiProcess: 'adminApi',
            apiProcessPath,
            environment: 'development',
            home,
        },
        throwOnError: true,
    })
    assert.equal(output, `${apiProcessPath}/process.js`)
})
