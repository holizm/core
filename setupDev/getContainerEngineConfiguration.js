export default (configuration, mirrors) => {
    const settings = JSON.parse(configuration)
    const uniqueMirrors = [...new Set(mirrors)]
    const existingMirrors = settings['registry-mirrors']
    if (JSON.stringify(existingMirrors) === JSON.stringify(uniqueMirrors)) return configuration
    settings['registry-mirrors'] = uniqueMirrors
    return JSON.stringify(settings, null, 4) + '\n'
}
