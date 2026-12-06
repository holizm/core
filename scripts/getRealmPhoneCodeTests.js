import assert from 'assert/strict'
import test from 'node:test'
import getRealmPhoneCode from './getRealmPhoneCode.js'

const codeUrlTemplate = 'https://api.example.invalid/accounts/sendCode?phone={phone}&code={code}'
const tenant = {
    domain: 'example.invalid',
    realm: 'business',
}

test('phone code setup requires a deployment opt-in', () => {
    assert.equal(getRealmPhoneCode(tenant), undefined)
    assert.throws(() => getRealmPhoneCode({
        ...tenant,
        instance: { phoneCode: { codeUrlTemplate: codeUrlTemplate.replace('https:', 'http:') } },
    }), /must be an HTTPS URL/)
})

test('phone code settings use the tenant statics host and preserve explicit false values', () => {
    assert.deepEqual(getRealmPhoneCode({
        ...tenant,
        instance: {
            phoneCode: {
                autoSubmitCode: false,
                codeLength: 6,
                codeUrlTemplate,
            },
        },
    }), {
        alias: 'businessOtp',
        config: {
            autoSubmitCode: 'false',
            codeLength: '6',
            codeUrlTemplate,
            fakeSendingCode: 'false',
            staticsOrigin: 'https://statics.example.invalid',
        },
    })
})
