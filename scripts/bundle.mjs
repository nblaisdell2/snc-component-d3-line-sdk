/**
 * Bundles src/component into ui-dist/:
 *   index.js          -> sys_ux_lib_asset.content
 *   content-meta.json -> sys_ux_lib_asset.content_meta (the asset's import list)
 */
import { build } from 'esbuild'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { platformUrls, sharedOptions, storedImports } from './esbuild-options.mjs'
import { readComponent } from './manifest.mjs'

// The platform wraps the served asset in a loader that reads this global as the module's
// exports. The name comes from the asset name, which here is the component tag.
const { tag } = readComponent(JSON.parse(await readFile('now-ui.json', 'utf8')))
const exportsGlobal = `window.__TECTONIC__${tag.replace(/-/g, '_')}`

const result = await build({
    ...sharedOptions,
    entryPoints: ['src/component/index.js'],
    outfile: 'ui-dist/index.js',
    minify: true,
    write: false,
    logLevel: 'warning',
    banner: { js: `${storedImports}\n/*__ESM_BODY_START__*/` },
    footer: { js: `${exportsGlobal}={};\n/*__ESM_BODY_END__*/` },
})

const code = result.outputFiles[0].text

// CDATA cannot contain "]]>", and the SDK writes this file into a CDATA block.
if (code.includes(']]>')) throw new Error('Bundle contains "]]>", which would corrupt the asset record')

const contentMeta = {
    imports: platformUrls.map((path) => ({ kind: 'import-statement', path })),
    exports: [],
}

await mkdir('ui-dist', { recursive: true })
await writeFile('ui-dist/index.js', code)
await writeFile('ui-dist/content-meta.json', JSON.stringify(contentMeta))

console.log(`[bundle] ui-dist/index.js ${(code.length / 1024).toFixed(1)} KB`)
