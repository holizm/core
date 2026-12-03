import assert from 'assert/strict'
import { mkdtempSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { test } from 'node:test'
import {
    deleteFile,
    getContent,
    writeFile,
} from './os.js'
import setBreakpointDevices from './setBreakpointDevices.js'

test('setBreakpointDevices updates managed presets and preserves other preferences', () => {
    const directory = mkdtempSync(join(tmpdir(), 'setBreakpointDevices'))
    const path = join(directory, 'Preferences')
    const key = 'custom-emulated-device-list'
    const customDevice = { title: 'Personal device' }
    const preferences = {
        devtools: {
            preferences: {
                custom: 'Retained',
                'custom-emulated-device-list': JSON.stringify([
                    customDevice,
                    { title: '1-xs' },
                    { title: '1-xs' },
                    { title: '6-xxl' },
                ]),
            },
        },
        unrelated: true,
    }
    try {
        writeFile(path, JSON.stringify(preferences))
        setBreakpointDevices(path)
        const configured = getContent(path)
        const updated = JSON.parse(configured)
        const [retainedDevice, ...rest] = JSON.parse(updated.devtools.preferences[key])
        assert.deepEqual(retainedDevice, customDevice)
        assert.deepEqual(rest.map(device => device.screen.vertical.width), [360, 640, 768, 1024, 1280, 1536, 1920])
        assert.deepEqual(rest.map(device => device.screen.horizontal.height), [360, 640, 768, 1024, 1280, 1536, 1920])
        assert.equal(updated.devtools.preferences.custom, 'Retained')
        assert.equal(updated.unrelated, true)
        setBreakpointDevices(path)
        assert.equal(getContent(path), configured)
    } finally {
        deleteFile(directory)
    }
})
