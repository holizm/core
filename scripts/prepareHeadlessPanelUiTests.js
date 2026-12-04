import assert from 'assert/strict'
import fs from 'fs'
import os from 'os'
import path from 'path'
import test from 'node:test'
import prepareHeadlessPanelUi from './prepareHeadlessPanelUi.js'

test('headless composition supplies its own bootstrap exports and preserves customization', t => {
    const processPath = fs.mkdtempSync(path.join(os.tmpdir(), 'headlessUiContract'))
    t.after(() => fs.rmSync(processPath, {
        force: true,
        recursive: true,
    }))
    fs.mkdirSync(path.join(processPath, 'panel'))
    fs.writeFileSync(path.join(processPath, 'panel/error.jsx'), '')
    const volumes = []
    const params = {
        addVolume: (...rest) => volumes.push(rest),
        containerHome: '/container',
        home: path.resolve(import.meta.dirname, '../..'),
        process: 'userPanel',
        processPath,
        repo: 'phoneAi',
    }
    prepareHeadlessPanelUi(params)
    const entryPath = path.join(processPath, 'panel.jsx')
    const entry = fs.readFileSync(entryPath, 'utf8')
    assert.match(entry, /export default \{/)
    for (const component of ['Error', 'ErrorBoundary', 'Loader', 'NoAccess']) {
        assert.match(entry, new RegExp(`    ${component},`))
    }
    assert.match(entry, /^import \{ Routing \} from 'panel'/m)
    assert.match(entry, /Root: Routing/)
    assert.doesNotMatch(entry, /simplePanel|complexPanel/)
    assert.ok(volumes.some(([source, target]) => source === entryPath && target === '/container/phoneAi/userPanel/src/panel.jsx'))
    assert.match(fs.readFileSync(path.join(processPath, 'panel/error.jsx'), 'utf8'), /export default/)
    assert.match(fs.readFileSync(path.join(processPath, 'panel/loader.html'), 'utf8'), /class='loader'/)
    assert.match(fs.readFileSync(path.join(processPath, 'panel/initial.css'), 'utf8'), /@keyframes loaderSpin/)
    assert.ok(volumes.some(([source, target]) => target === '/container/phoneAi/userPanel/src/initial.css'))
    assert.ok(volumes.some(([source, target]) => target === '/container/phoneAi/userPanel/src/index.css'))
    assert.equal(fs.readFileSync(path.join(processPath, 'panel/index.css'), 'utf8'), `@import 'tailwindcss';\n`)
    const legacyEntry = path.join(processPath, 'panelUi.jsx')
    fs.renameSync(entryPath, legacyEntry)
    volumes.length = 0
    prepareHeadlessPanelUi(params)
    assert.equal(fs.existsSync(entryPath), false)
    assert.ok(volumes.some(([source, target]) => source === legacyEntry && target === '/container/phoneAi/userPanel/src/panel.jsx'))
    volumes.length = 0
    fs.writeFileSync(path.join(processPath, 'panel/initial.css'), '.customLoader {}\n')
    fs.writeFileSync(entryPath, 'export default customUi\n')
    fs.writeFileSync(path.join(processPath, 'panel/error.jsx'), 'export default CustomError\n')
    prepareHeadlessPanelUi(params)
    assert.ok(volumes.some(([source, target]) => source === entryPath && target === '/container/phoneAi/userPanel/src/panel.jsx'))
    assert.equal(fs.readFileSync(entryPath, 'utf8'), 'export default customUi\n')
    assert.equal(fs.readFileSync(path.join(processPath, 'panel/error.jsx'), 'utf8'), 'export default CustomError\n')
    assert.equal(fs.readFileSync(path.join(processPath, 'panel/initial.css'), 'utf8'), '.customLoader {}\n')
})
