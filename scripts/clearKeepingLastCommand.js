import { execFileSync } from 'child_process'
import { basename } from 'path'

export default (...rest) => {
    if (!process.stdout.isTTY || !process.argv[1]) return
    const helper = `${import.meta.dirname}/clearKeepingLastCommand.sh`
    execFileSync('bash', [
        '-c',
        '. "$1"; shift; clearKeepingLastCommand "$@"',
        'clearKeepingLastCommand',
        helper,
        basename(process.argv[1]),
        ...rest,
    ], { stdio: 'inherit' })
}
