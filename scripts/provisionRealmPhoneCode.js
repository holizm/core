const providerId = 'phone-code-authenticator'
const loginTheme = 'phoneCode'

export default async (request, realmPath, siteClient, {
    alias,
    config,
}) => {
    const base = `${realmPath}/authentication`
    const flows = `${base}/flows`
    const executions = `${flows}/${encodeURIComponent(alias)}/executions`
    const findFlow = async () => (await request('GET', flows)).find(flow => flow.alias === alias)
    let flow = await findFlow()
    const previousBinding = siteClient.authenticationFlowBindingOverrides?.browser
    if (previousBinding && previousBinding !== flow?.id) {
        throw new Error('The site client already uses a different browser flow')
    }
    const previousTheme = siteClient.attributes?.login_theme
    if (previousTheme && previousTheme !== loginTheme) {
        throw new Error('The site client already uses a different login theme')
    }

    const provider = await request('GET', `${base}/config-description/${providerId}`, undefined, true)
    if (!provider) throw new Error('The Keycloak phone code provider is missing')
    const supported = new Set(provider.properties.map(property => property.name))
    if (Object.keys(config).some(key => !supported.has(key))) {
        throw new Error('The installed Keycloak phone code provider does not support the requested settings')
    }
    if (!flow) {
        await request('POST', flows, {
            alias,
            builtIn: false,
            providerId: 'basic-flow',
            topLevel: true,
        })
        flow = await findFlow()
    }
    if (!flow?.id || !flow.topLevel || flow.builtIn || flow.providerId !== 'basic-flow') {
        throw new Error('The requested OTP flow is not a custom browser flow')
    }

    let steps = await request('GET', executions)
    if (steps.length === 0) {
        await request('POST', `${executions}/execution`, { provider: providerId })
        steps = await request('GET', executions)
    }
    const [step] = steps
    if (steps.length !== 1 || step?.providerId !== providerId || !step.id) {
        throw new Error('The requested flow must contain a single phone code execution')
    }
    if (step.requirement !== 'REQUIRED') {
        await request('PUT', executions, {
            ...step,
            requirement: 'REQUIRED',
        })
    }

    if (step.authenticationConfig) {
        const resource = `${base}/config/${step.authenticationConfig}`
        const previous = await request('GET', resource)
        if (Object.entries(config).some(([key, value]) => previous.config?.[key] !== value)) {
            await request('PUT', resource, {
                ...previous,
                config: {
                    ...previous.config,
                    ...config,
                },
            })
        }
    }
    else {
        await request('POST', `${base}/executions/${step.id}/config`, {
            alias,
            config,
        })
    }

    if (previousBinding === flow.id && previousTheme === loginTheme) return
    await request('PUT', `${realmPath}/clients/${siteClient.id}`, {
        attributes: {
            ...siteClient.attributes,
            login_theme: loginTheme,
        },
        authenticationFlowBindingOverrides: {
            ...siteClient.authenticationFlowBindingOverrides,
            browser: flow.id,
        },
    })
}
