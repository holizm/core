import assert from 'assert/strict'
import { registerHooks } from 'module'
import { test } from 'node:test'

const mockUrl = new URL('../testing/scripts/webServerTemplateMockProvider.js', import.meta.url).href
registerHooks({
    resolve: (specifier, context, nextResolve) => specifier === './os.js' && context.parentURL.endsWith('/setupWebServer.js')
        ?
        {
            shortCircuit: true,
            url: mockUrl,
        }
        :
        nextResolve(specifier, context),
})
const { default: setupWebServer } = await import('./setupWebServer.js')

test('setupWebServer writes locale-aware configuration and includes', () => {
    const calls = []
    globalThis.mockWebServerTemplates = (source, target, params) => {
        calls.push({
            params,
            source,
            target,
        })
        return target.endsWith('.conf')
    }
    try {
        assert.equal(setupWebServer({
            home: '/home/dev',
            host: 'shop.local',
            locales: 'en,fa,',
            processPath: '/home/dev/shop/site',
            webServerPath: '/tmp/webServer',
        }), true)
        assert.equal(calls.length, 2)
        assert.equal(calls[0].target, '/tmp/webServer/conf.d/shop.local.conf')
        assert.equal(calls[1].target, '/tmp/webServer/includes/shop.local')
        assert.equal(calls[0].params.localesRegex, 'en|fa')
    }
    finally {
        delete globalThis.mockWebServerTemplates
    }
})

test('setupWebServer redirects only the configured default locale on site hosts', () => {
    const cases = [
        ['shop.example', 'site', 'fa', 'fa'],
        ['store.example', 'storeSite', 'en', 'en'],
        ['shop.example', 'siteApi', 'fa', ''],
        ['api.store.example', 'siteApi', 'fa', ''],
        ['admin.example', 'adminPanel', 'en', ''],
        ['shop.example', 'site', 'de', ''],
    ]
    try {
        for (const [host, process, defaultLocale, expected] of cases) {
            let rule
            globalThis.mockWebServerTemplates = (source, target, params) => {
                rule = params.defaultLocaleRedirect
                return true
            }
            setupWebServer({
                defaultLocale,
                home: '/home/dev',
                host,
                locales: 'en,fa,ar',
                processPath: `/home/dev/store/${process}`,
                webServerPath: '/tmp/webServer',
            })
            if (expected) {
                assert.ok(rule.includes(`^/${expected}(/.*)$`))
                assert.ok(rule.includes(`^/${expected}([?].*)?$`))
            }
            else {
                assert.equal(rule, '')
            }
        }
    }
    finally {
        delete globalThis.mockWebServerTemplates
    }
})
