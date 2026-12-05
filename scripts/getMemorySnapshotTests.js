import assert from 'assert/strict'
import test from 'node:test'
import getMemorySnapshot from './getMemorySnapshot.js'

test('uses available memory and ranks combined application RSS', () => {
    const memoryInfo = 'MemTotal: 4096 kB\nMemFree: 128 kB\nMemAvailable: 1024 kB\n'
    const processes = Array.from({ length: 12 }, (_, index) => `${index + 1} ${index + 1} app${index + 1}`)
    processes.push('13 7 helper', '14 7 worker', '15 0 kernel')
    const snapshot = getMemorySnapshot(memoryInfo, processes.join('\n'), (pid, command) =>
        Number(pid) >= 13 ? 'combined' : command)
    assert.equal(snapshot.available, 1024)
    assert.equal(snapshot.total, 4096)
    assert.equal(snapshot.occupied, 3072)
    assert.equal(snapshot.applications.length, 10)
    assert.deepEqual(snapshot.applications[0], ['combined', 14])
    assert.deepEqual(snapshot.applications.at(-1), ['app4', 4])
})

test('rejects a missing available-memory measurement', () => {
    assert.throws(() => getMemorySnapshot('MemTotal: 4096 kB\n', '', String), /Meminfo|meminfo/)
})
