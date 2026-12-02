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
    const getHeads = options => `const heads = import.meta.glob('../themes/*/pages/head.jsx', {
${options}    import: 'default',
})

export default Object.fromEntries(Object.entries(heads).map(([path, head]) => [path.split('/')[2], head]))
`
    writeFile(`${headsDirectory}/index.jsx`, getHeads('    eager: true,\n'))
    writeFile(`${headsDirectory}/loaders.jsx`, getHeads(''))
    entryConfigurations.forEach(configuration => {
        const directory = `/tmp/${repo}/${process}/${configuration.directory}`
        removeAndRecreateDir(directory)
        const imports = []
        const properties = []
        const loaders = []
        themeDirectories.forEach(themeDirectory => {
            if (!isFile(join(processPath, '..', themeDirectory, 'pages', `${configuration.type}.jsx`))) return
            const theme = getThemeKey(themeDirectory)
            const component = `Theme${theme}${configuration.suffix}`
            loaders.push(`    '${theme}': () => import('../themes/${theme}/pages/${configuration.type}'),`)
            if (configuration.type === 'index') {
                createThemeIndexEntry({
                    directory,
                    theme,
                })
                imports.push(`import ${component} from './${theme}'`)
                properties.push(`    '${theme}': ${component},`)
            }
        })
        if (configuration.type === 'index') writeFile(`${directory}/loaders.jsx`, `export default {\n${loaders.join('\n')}\n}\n`)
        const importBlock = imports.length ? `${imports.join('\n')}\n\n` : ''
        const content = `${importBlock}export default {\n${(configuration.type === 'index' ? properties : loaders).join('\n')}\n}\n`
        writeFile(`${directory}/index.jsx`, content)
    })
}
