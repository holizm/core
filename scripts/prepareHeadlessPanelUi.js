import path from 'path'
import isFile from './isFile.js'
import {
    getContent,
    writeFile,
} from './os.js'

export default params => {
    const targetBase = `${params.containerHome}/${params.repo}/${params.process}/src`
    const files = [
        ['panel.jsx', 'panelTemplate', 'panel.jsx', 'panelUi.jsx'],
        ['panel/error.jsx', 'errorTemplate', 'panel/error.jsx'],
        ['panel/errorBoundary.jsx', 'errorBoundaryTemplate', 'panel/errorBoundary.jsx'],
        ['panel/loader.jsx', 'loaderTemplate', 'panel/loader.jsx'],
        ['panel/unauthorized.jsx', 'unauthorizedTemplate', 'panel/unauthorized.jsx'],
        ['panel/head.html', 'headTemplate', 'head.html'],
        ['panel/initial.css', 'initialStyleTemplate', 'initial.css'],
        ['panel/index.css', 'styleTemplate', 'index.css'],
        ['panel/loader.html', 'loaderMarkupTemplate', 'loader.html'],
    ]
    for (const [source, template, target, legacySource] of files) {
        const sourcePath = path.join(params.processPath, source)
        if (!isFile(sourcePath) || !getContent(sourcePath).trim()) {
            const legacyPath = legacySource && path.join(params.processPath, legacySource)
            if (isFile(legacyPath) && getContent(legacyPath).trim()) {
                params.addVolume(legacyPath, `${targetBase}/${target}`)
                continue
            }
            writeFile(sourcePath, getContent(path.join(params.home, 'core/panel/headless', template)))
        }
        params.addVolume(sourcePath, `${targetBase}/${target}`)
    }
}
