import { Record } from '@servicenow/sdk/core'

/**
 * The browser side: the bundled JavaScript and the custom element it registers.
 */

/** The bundle from `npm run bundle`, served at /uxasset/externals/<name>.jsdbx */
export const lineChartAsset = Record({
    $id: Now.ID['line-chart-asset'],
    table: 'sys_ux_lib_asset',
    data: {
        name: 'x-2356682-line-chart-sdk/index',
        category: 'component',
        mime_type: 'application/javascript',
        es_module: true,
        bundled_asset: false,
        is_attachment: false,
        content: Now.include('../../../ui-dist/index.js'),
        content_meta: Now.include('../../../ui-dist/content-meta.json'),
    },
})

/** The custom element. `tag` must match createCustomElement() in src/component/index.js. */
export const lineChartComponent = Record({
    $id: Now.ID['line-chart-component'],
    table: 'sys_ux_lib_component',
    data: {
        tag: 'x-2356682-line-chart-sdk',
        source_script_name: 'x-2356682-line-chart-sdk',
        iconLabel: 'list-outline',
        specialized: true,
        suspend_on_view_change: false,
        required_translation_keys: '[]',
    },
})

/** Tells the platform which asset to load for the element. */
Record({
    $id: Now.ID['line-chart-component-asset'],
    table: 'sys_ux_lib_component_m2m_asset',
    data: {
        component: lineChartComponent,
        asset: lineChartAsset,
        sys_policy: 'read',
    },
})
