import assert from 'assert/strict'
import test from 'node:test'
import getContainerEngineConfiguration from './getContainerEngineConfiguration.js'

test('replaces mirrors in file order and preserves other daemon settings', () => {
    const configuration = '{"live-restore":true,"registry-mirrors":["https://old.example"]}'
    const mirrors = ['https://first.example', 'https://second.example', 'https://first.example']
    assert.deepEqual(JSON.parse(getContainerEngineConfiguration(configuration, mirrors)), {
        'live-restore': true,
        'registry-mirrors': mirrors.slice(0, 2),
    })
})

test('preserves the original configuration when the mirror list already matches', () => {
    const configuration = '{"registry-mirrors":["https://first.example"]}'
    assert.equal(getContainerEngineConfiguration(configuration, ['https://first.example']), configuration)
})

test('clears configured mirrors when the list is empty', () => {
    const configuration = '{"registry-mirrors":["https://first.example"]}'
    assert.deepEqual(JSON.parse(getContainerEngineConfiguration(configuration, []))['registry-mirrors'], [])
})

test('rejects invalid daemon JSON', () => {
    assert.throws(() => getContainerEngineConfiguration('{', []), SyntaxError)
})
