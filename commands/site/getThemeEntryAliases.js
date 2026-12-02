import { existsSync } from 'fs'
import { join } from 'path'

const directories = {
    themeHeadLoaders: 'themeHeads',
    themeHeads: 'themeHeads',
    themeIndexes: 'themeIndexes',
    themeIndexLoaders: 'themeIndexes',
    themeLayouts: 'themeLayouts',
    themeStyles: 'themeStyles',
}

export default (srcBase, absolute) => {
    const aliases = {}
    for (const [name, directory] of Object.entries(directories)) {
        const target = name.endsWith('Loaders') ? join(directory, 'loaders.jsx') : directory
        const entry = target === directory ? join(directory, 'index.jsx') : target
        if (existsSync(join(srcBase, entry))) aliases[name] = absolute ? join(srcBase, target) : `./src/${target}`
    }
    return aliases
}
