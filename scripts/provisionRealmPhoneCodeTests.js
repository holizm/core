import assert from 'assert/strict'
import test from 'node:test'
import provisionRealmPhoneCode from './provisionRealmPhoneCode.js'

const realm = 'realms/business'
const base = `${realm}/authentication`
const providerId = 'phone-code-authenticator'
const executions = `${base}/flows/businessOtp/executions`
const settings = {
    alias: 'businessOtp',
    config: { staticsOrigin: 'https://statics.example.invalid' },
}

test('provisions phone code, scopes it to the site client and reuses it on retry', async () => {
    const client = {
        attributes: { existing: 'kept' },
        authenticationFlowBindingOverrides: { direct_grant: 'directFlow' },
        id: 'siteId',
    }
    const writes = []
    const flowList = []
    const steps = []
    let config
    const request = async (method, path, body) => {
        if (method === 'GET') {
            if (path === `${base}/flows`) return flowList
            if (path === executions) return steps
            if (path === `${base}/config-description/${providerId}`) {
                const description = { properties: [{ name: 'staticsOrigin' }] }
                return description
            }
            if (path === `${base}/config/configId`) return config
        }
        writes.push(`${method} ${path}`)
        if (method === 'POST' && path === `${base}/flows`) {
            flowList.push({
                ...body,
                id: 'browserFlow',
            })
            return
        }
        if (method === 'POST' && path === `${executions}/execution`) {
            steps.push({
                id: 'executionId',
                providerId: body.provider,
                requirement: 'DISABLED',
            })
            return
        }
        if (method === 'PUT' && path === executions) {
            Object.assign(steps[0], body)
            return
        }
        if (method === 'POST' && path === `${base}/executions/executionId/config`) {
            config = body
            steps[0].authenticationConfig = 'configId'
            return
        }
        if (method === 'PUT' && path === `${base}/config/configId`) {
            config = body
            return
        }
        if (method === 'PUT' && path === `${realm}/clients/siteId`) {
            Object.assign(client, body)
            return
        }
        throw new Error(`Unexpected ${method} ${path}`)
    }

    await provisionRealmPhoneCode(request, realm, client, settings)
    assert.equal(steps[0].requirement, 'REQUIRED')
    assert.deepEqual(config, settings)
    assert.deepEqual(client.attributes, {
        existing: 'kept',
        login_theme: 'phoneCode',
    })
    assert.deepEqual(client.authenticationFlowBindingOverrides, {
        browser: 'browserFlow',
        direct_grant: 'directFlow',
    })
    assert.equal(writes.length, 5)
    await provisionRealmPhoneCode(request, realm, client, settings)
    assert.equal(writes.length, 5)

    config.config = {
        ...config.config,
        logoUrl: 'existingLogo',
        staticsOrigin: 'https://statics.old.invalid',
    }
    await provisionRealmPhoneCode(request, realm, client, settings)
    assert.equal(writes.at(-1), `PUT ${base}/config/configId`)
    assert.equal(config.config.logoUrl, 'existingLogo')
    assert.equal(config.config.staticsOrigin, settings.config.staticsOrigin)
})

test('a different existing browser override stops provisioning before writing', async () => {
    const client = { authenticationFlowBindingOverrides: { browser: 'customFlow' } }
    const request = async (method, path) => {
        assert.equal(method, 'GET')
        assert.equal(path, `${base}/flows`)
        return []
    }
    await assert.rejects(provisionRealmPhoneCode(request, realm, client, settings), /different browser flow/)
})
