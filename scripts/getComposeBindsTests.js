import assert from 'assert/strict'
import test from 'node:test'
import getComposeBinds from './getComposeBinds.js'

test('reads host and runtime paths from normalized Compose binds', () => {
    const compose = '    - type: bind\n      source: /host/source\n      target: /runtime/module\n'
    assert.deepEqual(getComposeBinds(compose), [{
        source: '/host/source',
        target: '/runtime/module',
    }])
})
