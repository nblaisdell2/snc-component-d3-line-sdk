/**
 * Turns now-ui.json into Fluent, replacing what `snc ui-component` did behind the scenes.
 * Output goes to src/fluent/component/from-manifest/. Do not edit those files by hand.
 *
 * Fluent is read statically (no loops or computed calls), so one Record() is written per
 * property and per event.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { readComponent, toAttribute, toEventProps, toMacroponentProps, toRootComponentConfig } from './manifest.mjs'

const OUT = 'src/fluent/component/from-manifest'
const HEADER = '// Generated from now-ui.json by scripts/generate.mjs. Do not edit.\n'

const { component } = readComponent(JSON.parse(await readFile('now-ui.json', 'utf8')))
const { properties, actions = [] } = component

const lit = (value) => JSON.stringify(value)
const record = (key, table, fields) => {
    const data = Object.entries(fields).map(([field, value]) => `        ${field}: ${value},`)
    return `Record({\n    $id: Now.ID[${lit(key)}],\n    table: ${lit(table)},\n    data: {\n${data.join('\n')}\n    },\n})\n`
}
const constName = (action) => action.toLowerCase().replace(/_(\w)/g, (_, c) => c.toUpperCase())

const attributes = properties.map((property) => {
    const fields = Object.entries(toAttribute(property)).map(([field, value]) => [field, lit(value)])
    return record(`attr-${property.name}`, 'sys_ux_lib_component_attr', {
        model: 'lineChartComponent',
        name: '`var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`',
        ...Object.fromEntries(fields),
        max_length: 255,
        active: true,
    })
})

const events = actions.map(
    ({ name, label, description, payload }) =>
        `export const ${constName(name)} = ` +
        record(`event-${name}`, 'sys_ux_event', {
            event_name: lit(name),
            label: lit(label),
            description: lit(description),
            props: lit(JSON.stringify(toEventProps(payload))),
            interfaces: lit('[]'),
            schema_version: lit('1.0.0'),
        })
)

const files = {
    'attributes.now.ts': [
        `${HEADER}import { Record } from '@servicenow/sdk/core'\nimport { lineChartComponent } from '../library.now'\n`,
        ...attributes,
    ].join('\n'),
    'events.now.ts': [`${HEADER}import { Record } from '@servicenow/sdk/core'\n`, ...events].join('\n'),
    'props.json': JSON.stringify(toMacroponentProps(properties)),
    'root-component-config.json': JSON.stringify(toRootComponentConfig(properties)),
}

await mkdir(OUT, { recursive: true })
await Promise.all(Object.entries(files).map(([name, text]) => writeFile(`${OUT}/${name}`, text)))
console.log(`[generate] ${properties.length} properties, ${actions.length} events -> ${OUT}`)
