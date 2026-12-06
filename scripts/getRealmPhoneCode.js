const optionalSettings = {
    autoSubmitCode: value => typeof value === 'boolean',
    codeLength: value => Number.isInteger(value) && value >= 4 && value <= 10,
    secondsToEnableResending: value => Number.isInteger(value) && value >= 0,
    separateCodeInputs: value => typeof value === 'boolean',
}

export default ({
    domain,
    instance,
    realm,
}) => {
    const phoneCode = instance?.phoneCode
    if (phoneCode === undefined) return
    if (!phoneCode || typeof phoneCode !== 'object' || Array.isArray(phoneCode)) {
        throw new Error('Deployment phoneCode must be an object')
    }

    const {
        codeUrlTemplate,
        flowAlias,
    } = phoneCode
    const url = typeof codeUrlTemplate === 'string' && URL.canParse(codeUrlTemplate) && new URL(codeUrlTemplate)
    if (url?.protocol !== 'https:' || !codeUrlTemplate.includes('{phone}') || !codeUrlTemplate.includes('{code}')) {
        throw new Error('Deployment phoneCode.codeUrlTemplate must be an HTTPS URL with {phone} and {code}')
    }

    const alias = flowAlias ?? `${realm}Otp`
    if (typeof alias !== 'string' || !alias.trim()) {
        throw new Error('Deployment phoneCode.flowAlias must be a non-empty string')
    }

    const config = {
        codeUrlTemplate,
        fakeSendingCode: 'false',
        staticsOrigin: `https://statics.${domain}`,
    }
    for (const [key, isValid] of Object.entries(optionalSettings)) {
        const value = phoneCode[key]
        if (value === undefined) continue
        if (!isValid(value)) throw new Error(`Invalid deployment phoneCode.${key}`)
        config[key] = String(value)
    }

    const settings = {
        alias,
        config,
    }
    return settings
}
