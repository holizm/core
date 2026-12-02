import assert from 'assert/strict'
import {
    mkdirSync,
    mkdtempSync,
    rmSync,
    writeFileSync,
} from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import test from 'node:test'
import getThemeEntryAliases from './getThemeEntryAliases.js'

test('resolves lazy theme entries alongside existing component registries', t => {
    const root = mkdtempSync(join(tmpdir(), 'themeEntryAliases'))
    t.after(() => rmSync(root, {
        force: true,
        recursive: true,
    }))
    for (const directory of ['themeHeads', 'themeIndexes']) {
        mkdirSync(join(root, directory))
        for (const file of ['index.jsx', 'loaders.jsx']) writeFileSync(join(root, directory, file), 'export default {}')
    }
    assert.deepEqual(getThemeEntryAliases(root, false), {
        themeHeadLoaders: './src/themeHeads/loaders.jsx',
        themeHeads: './src/themeHeads',
        themeIndexes: './src/themeIndexes',
        themeIndexLoaders: './src/themeIndexes/loaders.jsx',
    })
    assert.equal(getThemeEntryAliases(root, true).themeIndexLoaders, join(root, 'themeIndexes/loaders.jsx'))
})
