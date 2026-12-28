/**
 * esbuild settings shared by the production bundle and the dev server.
 *
 * ServiceNow already serves the Seismic runtime (ui-core and the snabbdom renderer), and
 * the chart must use that copy: a second one would not share UI Builder's component
 * registry. Everything else, including D3, is bundled.
 *
 * The platform rewrites component imports as it serves them, for example
 *
 *   stored:  import*as uiCore from"/uxasset/externals/@servicenow/ui-core/index.jsdbx";
 *   served:  import {servicenowUiCore as uiCore} from"/uxasset/externals/@servicenow/ui-mega/index.jsdbx";
 *
 * It expects the layout `snc ui-component` emits: one namespace import per line, then the
 * code between ESM_BODY markers. esbuild would emit named imports instead, so the import
 * lines are written here as a banner and the bundle reads from those namespaces.
 */
const PLATFORM_MODULES = {
    '@servicenow/ui-core': { local: 'uiCore', served: 'servicenowUiCore' },
    '@servicenow/ui-renderer-snabbdom': { local: 'uiRenderer', served: 'servicenowUiRendererSnabbdom' },
}

const assetUrl = (name) => `/uxasset/externals/${name}/index.jsdbx`

export const platformUrls = Object.keys(PLATFORM_MODULES).map(assetUrl)

/** Import lines as stored in sys_ux_lib_asset. */
export const storedImports = Object.entries(PLATFORM_MODULES)
    .map(([name, { local }]) => `import*as ${local} from"${assetUrl(name)}";`)
    .join('\n')

/** The same lines as the platform serves them. Used by the dev server. */
export const servedImports = Object.values(PLATFORM_MODULES)
    .map(({ local, served }) => `import {${served} as ${local}} from"${assetUrl('@servicenow/ui-mega')}";`)
    .join('\n')

const platformModules = {
    name: 'servicenow-platform-modules',
    setup(build) {
        build.onResolve({ filter: /^@servicenow\// }, ({ path }) =>
            path in PLATFORM_MODULES
                ? { path, namespace: 'platform' }
                : { errors: [{ text: `${path} is not listed in PLATFORM_MODULES` }] }
        )
        // __esModule makes `import x from` pick the namespace's own default export.
        build.onLoad({ filter: /.*/, namespace: 'platform' }, ({ path }) => ({
            contents: `module.exports = { __esModule: true, ...${PLATFORM_MODULES[path].local} }`,
        }))
    },
}

export const sharedOptions = {
    bundle: true,
    format: 'esm',
    target: 'es2020',
    // The view is written in JSX; compile it to the renderer's createElement.
    loader: { '.js': 'jsx', '.css': 'text' },
    jsxFactory: 'createElement',
    jsxFragment: 'Fragment',
    inject: ['scripts/jsx-shim.js'],
    plugins: [platformModules],
}
