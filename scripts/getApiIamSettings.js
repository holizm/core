import fs from 'fs'
import path from 'path'

export default ({
    home,
    repo,
}) => {
    const repositories = [...new Set([repo.replace(/Control$/, ''), repo])]
    const credentials = {
        adminApi: new Map(),
        site: new Map(),
    }
    for (const repository of repositories) {
        const secretPath = path.join(home, 'secrets', `${repository}.json`)
        if (!fs.existsSync(secretPath)) continue
        const settings = JSON.parse(fs.readFileSync(secretPath, 'utf8'))
        for (const [client, entries] of Object.entries(credentials)) {
            for (const entry of settings.production?.[client]?.iamClientSecrets || []) {
                if (entry.domain && entry.secret) entries.set(`${entry.domain}/${entry.realm || ''}`, entry)
            }
        }
    }
    const settings = {
        adminApi: { iamClientSecrets: [...credentials.adminApi.values()] },
        iam: fs.existsSync(path.join(home, 'secrets', 'privateCommon.json'))
            ? JSON.parse(fs.readFileSync(path.join(home, 'secrets', 'privateCommon.json'), 'utf8')).iam || {}
            : {},
        site: { iamClientSecrets: [...credentials.site.values()] },
    }
    return settings
}
