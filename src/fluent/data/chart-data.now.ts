import { ScriptInclude } from '@servicenow/sdk/core'

/** Shapes table rows and PA scores into the chart's `series` JSON. */
ScriptInclude({
    $id: Now.ID['d3-chart-data'],
    name: 'D3ChartData',
    description: 'Turns table or Performance Analytics data into series JSON for the D3 charts.',
    script: Now.include('../../server/script-includes/D3ChartData.js'),
    accessibleFrom: 'package_private',
    clientCallable: false,
    active: true,
})
