import { Role } from '@servicenow/sdk/core'

/**
 * Required to run the chart data resources. They read with GlideAggregate, which skips row
 * ACLs, so holders can count and sum records in any table this app can query.
 */
export const chartDataViewer = Role({
    name: 'x_2356682_line_sdk.data_viewer',
    description:
        'Can run the D3 line chart data resources. These aggregate any table without applying row-level access rules, so grant it only to people trusted with that data.',
})
