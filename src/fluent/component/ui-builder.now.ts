import { Record } from '@servicenow/sdk/core'
import { lineChartComponent } from './library.now'
import { chartClicked, pointClicked, pointHovered } from './from-manifest/events.now'

/**
 * The UI Builder side: what page authors see and configure.
 */

/** Wraps the custom element with a property panel and events. */
export const lineChartMacroponent = Record({
    $id: Now.ID['line-chart-macroponent'],
    table: 'sys_ux_macroponent',
    data: {
        name: 'D3 Line Chart (SDK)',
        category: 'primitives',
        root_component: lineChartComponent,
        root_component_config: Now.include('./from-manifest/root-component-config.json'),
        root_component_definition: '{"availableSlots":[]}',
        props: Now.include('./from-manifest/props.json'),
        // Joined by hand: [chartClicked, ...] type-checks and builds, but SDK 4.15.0 writes
        // "[object Object]" for each record in the array.
        dispatched_events: `${chartClicked.$id},${pointClicked.$id},${pointHovered.$id}`,
        // Platform records in sys_ux_macroponent_type: global.core and global.landing-page
        associated_types: ['d8899a0473000010f7353c78caf6a750', 'c1251a89db4c1010793ddf6b5e96199c'],
        composition: '[]',
        layout: '{}',
        schema_version: '1.0.0',
    },
})

const tileIcon = Record({
    $id: Now.ID['line-chart-tile-icon'],
    table: 'db_image',
    data: {
        name: 'sn_tile_icon/x-2356682-line-chart-sdk.svg',
        image: Now.attach('../../../tile-icon/generic-tile-icon.svg'),
        format: 'svg',
        category: 'tectonic',
        active: true,
    },
})

/** The tile in UI Builder's "Add component" panel. */
Record({
    $id: Now.ID['line-chart-toolbox'],
    table: 'sys_uib_toolbox_component',
    data: {
        label: 'D3 Line Chart (SDK)',
        description:
            'A configurable, multi-series line chart rendered with D3.js. Smooth/step curves, point markers, area fill, continuous numeric/time or category X-axis. Restyle it entirely from the property panel and hook into click/hover events.',
        macroponent: lineChartMacroponent,
        image_icon: tileIcon,
        internal_component: false,
        component_config: '{}',
        external_configuration_sources: '[]',
    },
})
