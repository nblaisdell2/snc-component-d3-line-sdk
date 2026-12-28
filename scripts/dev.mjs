/**
 * Local preview with live reload, replacing `snc ui-component develop`.
 * Serves example/element.js and proxies /uxasset to a ServiceNow instance, so the chart
 * runs on the real Seismic runtime. Those assets are public, so no login is needed.
 * Needs an instance that serves @servicenow/ui-mega (checked on a December 2026 PDI).
 *
 *   npm run dev
 *   SN_INSTANCE=https://other.service-now.com PORT=9000 npm run dev
 */
import { createServer } from 'node:http'
import { context } from 'esbuild'
import { servedImports, sharedOptions } from './esbuild-options.mjs'

const INSTANCE = process.env.SN_INSTANCE ?? process.env.npm_package_config_instance
const PORT = Number(process.env.PORT ?? 8081)
if (!INSTANCE) throw new Error('Set SN_INSTANCE, or run this through `npm run dev`')

const PAGE = `<!doctype html>
<meta charset="utf-8">
<title>D3 line chart dev</title>
<body>
<script type="module">new EventSource('/esbuild').addEventListener('change', () => location.reload())</script>
<script type="module" src="/element.js"></script>`

const ctx = await context({
    ...sharedOptions,
    entryPoints: ['example/element.js'],
    outdir: '.dev',
    write: false,
    sourcemap: 'inline',
    banner: { js: servedImports },
    logLevel: 'info',
})
await ctx.watch()
const bundler = await ctx.serve({ host: '127.0.0.1' })

/** GET `url` and stream the reply to `res`, stopping when the browser disconnects. */
async function proxy(url, req, res) {
    const abort = new AbortController()
    res.on('close', () => abort.abort())
    // esbuild only opens its live-reload stream for Accept: text/event-stream.
    const upstream = await fetch(url, { headers: { accept: req.headers.accept ?? '*/*' }, signal: abort.signal })
    res.writeHead(upstream.status, { 'content-type': upstream.headers.get('content-type') ?? 'text/plain' })
    for await (const chunk of upstream.body ?? []) res.write(chunk)
    res.end()
}

createServer(async (req, res) => {
    try {
        const { pathname } = new URL(req.url, 'http://localhost')
        if (pathname === '/') return res.writeHead(200, { 'content-type': 'text/html' }).end(PAGE)
        if (pathname.startsWith('/uxasset/')) return await proxy(INSTANCE + req.url, req, res)
        await proxy(`http://127.0.0.1:${bundler.port}${req.url}`, req, res)
    } catch (error) {
        if (error.name === 'AbortError') return
        console.error(`[dev] ${req.url}: ${error.message}`)
        if (!res.headersSent) res.writeHead(502)
        res.end()
    }
}).listen(PORT, '127.0.0.1', () => console.log(`[dev] http://localhost:${PORT} (platform modules from ${INSTANCE})`))
