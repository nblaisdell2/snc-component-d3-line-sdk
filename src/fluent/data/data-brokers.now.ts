import { Acl, Record } from '@servicenow/sdk/core'
import { chartDataViewer } from '../security/roles.now'

/**
 * Transform data resources. Page authors add these in UI Builder and bind
 * @data.<resource>.output to the chart's "Data · Series data" property.
 *
 * Each one needs its own execute ACL, or UI Builder refuses to run it. Both require the
 * data_viewer role (admins pass through adminOverrides).
 */

export const tableDataBroker = Record({
    $id: Now.ID['line-chart-data-broker'],
    table: 'sys_ux_data_broker_transform',
    data: {
        name: 'D3 Line Chart Data (SDK)',
        description: 'Aggregates a table into line chart series.',
        script: Now.include('../../server/data-brokers/d3-line-chart-data.js'),
        props: Now.include('../../server/data-brokers/d3-line-chart-data.properties.json'),
        mutates_server_data: false,
        private: false,
        batch_exclude: false,
        required_translations: '[]',
        schema_version: '1.0.0',
    },
})

Acl({
    $id: Now.ID['line-chart-data-broker-execute'],
    type: 'ux_data_broker',
    operation: 'execute',
    dataBroker: `${tableDataBroker.$id}`,
    roles: [chartDataViewer],
    active: true,
    adminOverrides: true,
})

export const indicatorDataBroker = Record({
    $id: Now.ID['line-chart-data-pa-broker'],
    table: 'sys_ux_data_broker_transform',
    data: {
        name: 'D3 Line Chart Data PA (SDK)',
        description: 'Turns Performance Analytics indicator scores into line chart series.',
        script: Now.include('../../server/data-brokers/d3-line-chart-data-pa.js'),
        props: Now.include('../../server/data-brokers/d3-line-chart-data-pa.properties.json'),
        mutates_server_data: false,
        private: false,
        batch_exclude: false,
        required_translations: '[]',
        schema_version: '1.0.0',
    },
})

Acl({
    $id: Now.ID['line-chart-data-pa-broker-execute'],
    type: 'ux_data_broker',
    operation: 'execute',
    dataBroker: `${indicatorDataBroker.$id}`,
    roles: [chartDataViewer],
    active: true,
    adminOverrides: true,
})
