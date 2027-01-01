import isSite from './isSite.js'
import kebabize from './kebabize.js'
import { replaceVariablesIfChanged } from './os.js'

export default params => {
    const {
        defaultLocale,
        home,
        host,
        locales,
        webServerPath,
    } = params

    const confDir = `${webServerPath}/conf.d`
    const includesDir = `${webServerPath}/includes`
    const templatePath = `${home}/core/webServer/reverseProxy`
    const includesTemplatePath = `${home}/core/webServer/proxyIncludes`
    const localesRegex = locales
        .split(',')
        .filter(Boolean)
        .join('|')
    const redirectDefaultLocale = isSite(params)
        && locales.split(',').includes(defaultLocale)
        && /^[a-z][a-zA-Z0-9]*$/.test(defaultLocale)
    const defaultLocalePrefix = redirectDefaultLocale && kebabize(defaultLocale)
    const defaultLocaleRedirect = redirectDefaultLocale
        ?
        `    if ($request_uri ~ "^/${defaultLocalePrefix}(/.*)$") {
        return 301 https://$server_name$1;
    }

    if ($request_uri ~ "^/${defaultLocalePrefix}([?].*)?$") {
        return 301 https://$server_name/$1;
    }

`
        :
        ''
    const templateParams = {
        ...params,
        defaultLocaleRedirect,
        localesRegex,
    }
    const confFile = `${confDir}/${host}.conf`
    const includesFile = `${includesDir}/${host}`
    const configurationChanged = replaceVariablesIfChanged(templatePath, confFile, templateParams)
    const includesChanged = replaceVariablesIfChanged(includesTemplatePath, includesFile, templateParams)
    return configurationChanged || includesChanged
}
