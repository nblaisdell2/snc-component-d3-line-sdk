// Generated from now-ui.json by scripts/generate.mjs. Do not edit.
import { Record } from '@servicenow/sdk/core'

export const chartClicked = Record({
    $id: Now.ID["event-CHART_CLICKED"],
    table: "sys_ux_event",
    data: {
        event_name: "CHART_CLICKED",
        label: "Chart clicked",
        description: "Fired when the user clicks anywhere on the chart (not on a specific point).",
        props: "[{\"name\":\"seriesCount\",\"label\":\"Number of series\",\"description\":\"How many series are currently rendered.\",\"valueType\":\"string\"},{\"name\":\"categoryCount\",\"label\":\"Number of categories\",\"description\":\"How many categories (x positions) are rendered.\",\"valueType\":\"string\"}]",
        interfaces: "[]",
        schema_version: "1.0.0",
    },
})

export const pointClicked = Record({
    $id: Now.ID["event-POINT_CLICKED"],
    table: "sys_ux_event",
    data: {
        event_name: "POINT_CLICKED",
        label: "Point clicked",
        description: "Fired when the user clicks an individual data point. Use to drill into details for that point.",
        props: "[{\"name\":\"seriesName\",\"label\":\"Series name\",\"description\":\"Name of the series the point belongs to.\",\"valueType\":\"string\"},{\"name\":\"label\",\"label\":\"Category label\",\"description\":\"The x-axis label of the point.\",\"valueType\":\"string\"},{\"name\":\"value\",\"label\":\"Value\",\"description\":\"The numeric value of the point.\",\"valueType\":\"string\"},{\"name\":\"seriesIndex\",\"label\":\"Series index\",\"description\":\"Zero-based index of the series.\",\"valueType\":\"string\"},{\"name\":\"categoryIndex\",\"label\":\"Category index\",\"description\":\"Zero-based index of the x position.\",\"valueType\":\"string\"}]",
        interfaces: "[]",
        schema_version: "1.0.0",
    },
})

export const pointHovered = Record({
    $id: Now.ID["event-POINT_HOVERED"],
    table: "sys_ux_event",
    data: {
        event_name: "POINT_HOVERED",
        label: "Point hovered",
        description: "Fired when the user hovers a data point. Useful for syncing external tooltips or details panels.",
        props: "[{\"name\":\"seriesName\",\"label\":\"Series name\",\"description\":\"Name of the series the point belongs to.\",\"valueType\":\"string\"},{\"name\":\"label\",\"label\":\"Category label\",\"description\":\"The x-axis label of the point.\",\"valueType\":\"string\"},{\"name\":\"value\",\"label\":\"Value\",\"description\":\"The numeric value of the point.\",\"valueType\":\"string\"}]",
        interfaces: "[]",
        schema_version: "1.0.0",
    },
})
