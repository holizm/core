import isFile from './isFile.js'
import {
    getContent,
    writeFile,
} from './os.js'

// The exact devices we want to enforce
const canonicalDevices = [
    ['1-xs', 360, 700, ['mobile', 'touch']],
    ['2-sm', 640, 1136, ['mobile', 'touch']],
    ['3-md', 768, 1024, ['mobile', 'touch']],
    ['4-lg', 1024, 768, ['touch']],
    ['5-xl', 1280, 800, []],
    ['6-2xl', 1536, 864, []],
    ['7-3xl', 1920, 1080, []],
].map(([title, width, height, capabilities]) => {
    const device = {
        capabilities,
        screen: {
            'device-pixel-ratio': 1,
            horizontal: {
                height: width,
                width: height,
            },
            vertical: {
                height,
                width,
            },
        },
        show: 'Default',
        'show-by-default': true,
        title,
        type: 'unknown',
        'user-agent': '',
    }
    return device
})

const canonicalTitles = new Set(['6-xxl', ...canonicalDevices.map(device => device.title)])
const deviceListKey = 'custom-emulated-device-list'

export default preferencesPath => {
    const preferences = isFile(preferencesPath) ? JSON.parse(getContent(preferencesPath)) : {}
    preferences.devtools ??= {}
    preferences.devtools.preferences ??= {}
    const devtoolsPreferences = preferences.devtools.preferences
    const devices = JSON.parse(devtoolsPreferences[deviceListKey] ?? '[]')

    // IDEMPOTENCY LOGIC:
    // 1. Filter out any existing devices that match our target titles (removes old/modified versions)
    // 2. Concatenate the user's other custom devices with our pristine canonical list
    const finalDevices = [
        ...devices.filter(device => !canonicalTitles.has(device.title)),
        ...canonicalDevices,
    ]

    // Save back to Chrome's exact expected format
    const deviceList = JSON.stringify(finalDevices)
    if (deviceList === devtoolsPreferences[deviceListKey]) return

    devtoolsPreferences[deviceListKey] = deviceList
    writeFile(preferencesPath, JSON.stringify(preferences))
}
