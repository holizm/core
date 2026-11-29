import { join } from 'path'
import createThemeIndexEntry from './createThemeIndexEntry.js'
import getThemeKey from './getThemeKey.js'
import isFile from './isFile.js'
import {
    removeAndRecreateDir,
    writeFile,
} from './os.js'

const entryConfigurations = [
    {
        directory: 'themeIndexes',
        suffix: 'Index',
        type: 'index',
    },
    {
        directory: 'themeLayouts',
        suffix: 'Layout',
        type: 'layout',
    },
]

export default params => {
    const {
        multiThemed,
        process,
        processPath,
        repo,
        themeDirectories,
    } = params
    if (!multiThemed) return
    const headsDirectory = `/tmp/${repo}/${process}/themeHeads`
    removeAndRecreateDir(headsDirectory)
    writeFile(`${headsDirectory}/index.jsx`, `const heads = import.meta.glob('../themes/*/pages/head.jsx', {
    eager: true,
    import: 'default',
})

export default Object.fromEntries(Object.entries(heads).map(([path, head]) => [path.split('/')[2], head]))
`)
    entryConfigurations.forEach(configuration => {
        const directory = `/tmp/${repo}/${process}/${configuration.directory}`
        removeAndRecreateDir(directory)
        const imports = []
        const properties = []
        themeDirectories.forEach(themeDirectory => {
            if (!isFile(join(processPath, '..', themeDirectory, 'pages', `${configuration.type}.jsx`))) return
            const theme = getThemeKey(themeDirectory)
            const component = `Theme${theme}${configuration.suffix}`
            if (configuration.type === 'layout') {
                properties.push(`    '${theme}': () => import('../themes/${theme}/pages/layout'),`)
            }
            else {
                createThemeIndexEntry({
                    directory,
                    theme,
                })
                imports.push(`import ${component} from './${theme}'`)
                properties.push(`    '${theme}': ${component},`)
            }
        })
        const importBlock = imports.length ? `${imports.join('\n')}\n\n` : ''
        const content = `${importBlock}export default {\n${properties.join('\n')}\n}\n`
        writeFile(`${directory}/index.jsx`, content)
    })
}
