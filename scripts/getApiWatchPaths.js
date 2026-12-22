import fs from 'fs'
import getDependencies from './getDependencies.js'
import getPaths from './getPaths.js'

export default ({
    home,
    process,
    repo,
}) => {
    const paths = getPaths({ home, process, repo })
    const dependencies = getDependencies({
        dependenciesPath: paths.dependenciesPath,
        essentialPartsPath: `${home}/core/essentialParts`,
        home,
        process,
        repo,
    })
    const watchPaths = new Set([
        `${home}/api/core`,
        `${home}/api/localization`,
        `${home}/core/essentialParts`,
        paths.commonPath,
        paths.processPath,
        `${paths.processPath}/commonApi`,
    ])

    for (const dependency of dependencies) {
        const runnablePart = dependency !== 'accounts'
            && fs.existsSync(`${home}/${repo}/${dependency}/part`)
        const dependencyRoot = runnablePart
            ?
            `${home}/${repo}/${dependency}`
            :
            `${home}/${dependency}`
        watchPaths.add(`${home}/${dependency}/api`)
        watchPaths.add(`${home}/${dependency}/part`)

        const sharedFunctions = `${dependencyRoot}/functions/shared`
        if (fs.existsSync(sharedFunctions)) watchPaths.add(sharedFunctions)
    }

    return [...watchPaths].filter(fs.existsSync).sort()
}
