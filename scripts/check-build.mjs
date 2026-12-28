/**
 * Catches problems `now-sdk build` reports as success. Runs at the end of `npm run build`.
 */
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

const DIR = 'dist/app'
const files = (await readdir(DIR, { recursive: true })).filter((file) => file.endsWith('.xml'))
const broken = []
const deletes = []

for (const file of files) {
    const xml = await readFile(join(DIR, file), 'utf8')
    // A record used where the SDK expected a string, such as inside a list field.
    // The JavaScript bundle is skipped: it may contain this text legitimately.
    if (!file.includes('sys_ux_lib_asset_') && xml.includes('[object Object]')) broken.push(file)
    if (xml.includes('action="DELETE"')) deletes.push(file)
}

if (deletes.length) {
    console.warn(`[check] Installing this build will DELETE ${deletes.length} record(s) from the instance:`)
    deletes.forEach((file) => console.warn(`  ${file}`))
}
if (broken.length) {
    console.error('[check] "[object Object]" written to a field. Use `${record.$id}` there:')
    broken.forEach((file) => console.error(`  ${file}`))
    process.exit(1)
}
console.log(`[check] ${files.length} records OK`)
