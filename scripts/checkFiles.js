import { spawn } from 'child_process'
import { statSync } from 'fs'
import { availableParallelism } from 'os'
import path from 'path'
import { matchesPolicyPath } from '../../policies/policyPathFilter.js'
import reportPolicyTimings from './reportPolicyTimings.js'

const workerPath = path.resolve(import.meta.dirname, 'checkPolicyWorker.js')
const codeExtensions = [
    'bash',
    'cjs',
    'conf',
    'css',
    'cts',
    'html',
    'java',
    'js',
    'json',
    'jsx',
    'md',
    'mdx',
    'mjs',
    'mts',
    'py',
    'sh',
    'sql',
    'ts',
    'tsx',
    'txt',
    'yaml',
    'yml',
]
const codeFileNames = [
    'Containerfile',
    'Dockerfile',
    'coreThemes',
    'dependencies',
    'nginx',
    'part',
    'tenants',
    'validCompoundWordClasses',
]

const args = process.argv.slice(2)
const policy = args.at(-1)?.startsWith('--policy=') ? args.pop().slice('--policy='.length) : undefined
const selectedPolicy = policy
    ? (await import(path.resolve(import.meta.dirname, '../../policies', policy))).default
    : undefined

const getFilePredicate = () => {
    const extensions = selectedPolicy?.includedExtensions ?? codeExtensions
    const extensionTerms = []
    for (const extension of extensions) {
        if (!extension) continue
        if (extensionTerms.length) extensionTerms.push('-o')
        extensionTerms.push('-name', `*.${extension}`)
    }
    if (extensions.includes('')) {
        if (extensionTerms.length) extensionTerms.push('-o')
        extensionTerms.push('!', '-name', '*.*')
    }

    let terms
    if (selectedPolicy?.includedFileNames?.length) {
        terms = selectedPolicy.includedFileNames.flatMap((name, index) => [
            ...(index ? ['-o'] : []),
            '-name',
            name,
        ])
    } else if (selectedPolicy) {
        terms = extensionTerms
    } else {
        terms = [...extensionTerms]
        for (const name of codeFileNames) {
            if (terms.length) terms.push('-o')
            terms.push('-name', name)
        }
    }

    return ['-type', 'f', ...(terms.length ? ['(', ...terms, ')'] : [])]
}

const findFiles = (target, predicate) => new Promise((resolve, reject) => {
    const prune = ['.git', 'coverage', 'dist', 'node_modules', 'vendor']
    const excluded = prune.flatMap((name, index) => [...(index ? ['-o'] : []), '-name', name])
    if (target === process.env.HOME) excluded.push('-o', '-path', `${target}/.*`)
    const finder = spawn('find', ['-H', target, '-mindepth', '1', '(', ...excluded, ')', '-prune', '-o', ...predicate, '-print0'])
    const chunks = []
    finder.stdout.on('data', chunk => chunks.push(chunk))
    finder.stderr.on('data', chunk => process.stderr.write(chunk))
    finder.on('error', reject)
    finder.on('close', code => {
        if (code !== 0) return reject(new Error(`find exited with ${code}`))
        const files = Buffer.concat(chunks).toString().split('\0')
            .filter(Boolean)
            .filter(file => !selectedPolicy || matchesPolicyPath(selectedPolicy, { path: file }))
            .sort()
        resolve(files)
    })
})

const runFile = (child, file) => new Promise((resolve, reject) => {
    let timings = []
    const onMessage = message => {
        if (message?.type === 'policyTimings') timings = message.timings
        if (message?.type !== 'done') return
        child.off('message', onMessage)
        child.off('exit', onExit)
        const result = {
            breaches: message.breaches,
            code: message.code,
            error: message.error,
            output: message.output,
            timings,
        }
        resolve(result)
    }
    const onExit = code => reject(new Error(`Policy worker exited with ${code} while checking ${file}`))
    child.on('message', onMessage)
    child.once('exit', onExit)
    child.send({
        file,
        policy,
    })
})

const predicate = getFilePredicate()
const targets = (args.length ? args : [process.cwd()]).map(target => path.resolve(target))
const targetFiles = await Promise.all(targets.map(target => statSync(target).isFile() ? [target] : findFiles(target, predicate)))
const files = [...new Set(targetFiles.flat())]
const parallelism = Math.min(availableParallelism(), files.length)
let next = 0
let failures = 0
const fileTimings = []
const policyBreaches = new Map()

await Promise.all(Array.from({ length: parallelism }, async () => {
    const child = spawn(process.execPath, [workerPath], { stdio: ['ignore', 'ignore', 'inherit', 'ipc'] })
    while (next < files.length) {
        const index = next++
        const result = await runFile(child, files[index])
        fileTimings.push(result.timings)
        for (const [policy, count] of result.breaches ?? []) {
            policyBreaches.set(policy, (policyBreaches.get(policy) ?? 0) + count)
        }
        if (result.output) {
            process.stdout.write(result.output)
        }
        if (result.error) process.stderr.write(result.error)
        if (result.code !== 0) failures++
    }
    child.send({ type: 'stop' })
}))

reportPolicyTimings(fileTimings)
if (policyBreaches.size) {
    const rows = [...policyBreaches].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    const policyWidth = Math.max('Policy'.length, ...rows.map(([policy]) => policy.length))
    const countWidth = Math.max('Breaches'.length, String(rows[0][1]).length)
    console.log(`\n| ${'Policy'.padEnd(policyWidth)} | ${'Breaches'.padStart(countWidth)} |`)
    console.log(`| ${'-'.repeat(policyWidth)} | ${'-'.repeat(countWidth - 1)}: |`)
    for (const [policy, count] of rows) {
        console.log(`| ${policy.padEnd(policyWidth)} | ${String(count).padStart(countWidth)} |`)
    }
}
if (failures) process.exitCode = 1
