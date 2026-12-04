import {
    exists,
    getContent,
    getLines,
    writeFile,
} from '../scripts/os.js'
import { runOnTerminal } from '../scripts/terminal.js'
import getContainerEngineConfiguration from './getContainerEngineConfiguration.js'

const configureContainerEngineMirrors = (mirrorPath, configurationPath, run) => {
    if (!exists(mirrorPath)) return

    run(`test -f ${mirrorPath} && test ! -L ${mirrorPath} && test -O ${mirrorPath} && test -z "$(find ${mirrorPath} -maxdepth 0 -perm /022 -print)"`)
    const configuration = exists(configurationPath) ? getContent(configurationPath) : '{}'
    const updatedConfiguration = getContainerEngineConfiguration(configuration, getLines(mirrorPath))

    if (updatedConfiguration !== configuration) {
        const candidate = run('mktemp /tmp/containerEngineConfiguration.XXXXXXXX')
        try {
            writeFile(candidate, updatedConfiguration)
            run(`dockerd --validate --config-file ${candidate}`)
            run(`install -m 0600 ${candidate} ${configurationPath}`)
        }
        finally {
            run(`rm -f -- ${candidate}`)
        }
    }

    run('systemctl reload docker')
}

if (import.meta.main) {
    configureContainerEngineMirrors('/var/tmp/containerEngineMirrors', '/etc/docker/daemon.json',
        command => runOnTerminal(command, { throwOnError: true }))
}

export default configureContainerEngineMirrors
