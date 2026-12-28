// Generated from now-ui.json by scripts/generate.mjs. Do not edit.
import { Record } from '@servicenow/sdk/core'
import { lineChartComponent } from '../library.now'

Record({
    $id: Now.ID["attr-series"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "series",
        column_label: "series",
        label: "Data · Series data",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-seriesLayout"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "seriesLayout",
        column_label: "seriesLayout",
        label: "Data · Series layout",
        internal_type: "string",
        default_value: "overlaid",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-stackOffset"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "stackOffset",
        column_label: "stackOffset",
        label: "Data · Stack offset",
        internal_type: "string",
        default_value: "none",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-xAxisType"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "xAxisType",
        column_label: "xAxisType",
        label: "Data · X-axis type",
        internal_type: "string",
        default_value: "category",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-chartTitle"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "chartTitle",
        column_label: "chartTitle",
        label: "Header & border · Title",
        internal_type: "string",
        default_value: "Tickets by Month",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-titleFontSize"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "titleFontSize",
        column_label: "titleFontSize",
        label: "Header & border · Title font size",
        internal_type: "string",
        default_value: "18",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-titleColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "titleColor",
        column_label: "titleColor",
        label: "Header & border · Title color",
        internal_type: "string",
        default_value: "#374151",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-componentWidth"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "componentWidth",
        column_label: "componentWidth",
        label: "Header & border · Width",
        internal_type: "string",
        default_value: "50%",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-componentPadding"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "componentPadding",
        column_label: "componentPadding",
        label: "Header & border · Padding",
        internal_type: "string",
        default_value: "12px",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-backgroundColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "backgroundColor",
        column_label: "backgroundColor",
        label: "Header & border · Background color",
        internal_type: "string",
        default_value: "transparent",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-borderColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "borderColor",
        column_label: "borderColor",
        label: "Header & border · Border color",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-borderWidth"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "borderWidth",
        column_label: "borderWidth",
        label: "Header & border · Border width",
        internal_type: "string",
        default_value: "0",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-borderRadius"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "borderRadius",
        column_label: "borderRadius",
        label: "Header & border · Border radius",
        internal_type: "string",
        default_value: "0",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-height"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "height",
        column_label: "height",
        label: "Display · Chart height (px)",
        internal_type: "string",
        default_value: "360",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-curveType"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "curveType",
        column_label: "curveType",
        label: "Display · Curve type",
        internal_type: "string",
        default_value: "linear",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-lineWidth"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "lineWidth",
        column_label: "lineWidth",
        label: "Display · Line width (px)",
        internal_type: "string",
        default_value: "2.5",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-lineStyle"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "lineStyle",
        column_label: "lineStyle",
        label: "Display · Line style",
        internal_type: "string",
        default_value: "solid",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-lineOpacity"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "lineOpacity",
        column_label: "lineOpacity",
        label: "Display · Line opacity",
        internal_type: "string",
        default_value: "1",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-connectNulls"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "connectNulls",
        column_label: "connectNulls",
        label: "Display · Connect gaps",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-dropShadow"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "dropShadow",
        column_label: "dropShadow",
        label: "Display · Drop shadow",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-dropShadowColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "dropShadowColor",
        column_label: "dropShadowColor",
        label: "Display · Shadow color (when drop shadow on)",
        internal_type: "string",
        default_value: "rgba(0,0,0,0.25)",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-blurAmountPx"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "blurAmountPx",
        column_label: "blurAmountPx",
        label: "Display · Shadow blur (when drop shadow on)",
        internal_type: "string",
        default_value: "4",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-hoverHighlight"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "hoverHighlight",
        column_label: "hoverHighlight",
        label: "Display · Hover highlight",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-hoverColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "hoverColor",
        column_label: "hoverColor",
        label: "Display · Hover color (when hover highlight on)",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-hoverDimOthers"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "hoverDimOthers",
        column_label: "hoverDimOthers",
        label: "Display · Dim others on hover",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-animate"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "animate",
        column_label: "animate",
        label: "Display · Animate",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-animationDuration"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "animationDuration",
        column_label: "animationDuration",
        label: "Display · Animation duration (ms)",
        internal_type: "string",
        default_value: "800",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-animationEasing"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "animationEasing",
        column_label: "animationEasing",
        label: "Display · Animation easing",
        internal_type: "string",
        default_value: "cubicOut",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-animationStagger"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "animationStagger",
        column_label: "animationStagger",
        label: "Display · Animation stagger (ms)",
        internal_type: "string",
        default_value: "0",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-chartFontFamily"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "chartFontFamily",
        column_label: "chartFontFamily",
        label: "Display · Base font family",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-showPoints"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "showPoints",
        column_label: "showPoints",
        label: "Markers · Show markers",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-pointShape"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "pointShape",
        column_label: "pointShape",
        label: "Markers · Shape",
        internal_type: "string",
        default_value: "circle",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-pointSize"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "pointSize",
        column_label: "pointSize",
        label: "Markers · Size (px)",
        internal_type: "string",
        default_value: "6",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-markerStyle"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "markerStyle",
        column_label: "markerStyle",
        label: "Markers · Style",
        internal_type: "string",
        default_value: "filled",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-areaFill"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "areaFill",
        column_label: "areaFill",
        label: "Area · Fill under line",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-areaFillStyle"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "areaFillStyle",
        column_label: "areaFillStyle",
        label: "Area · Fill style",
        internal_type: "string",
        default_value: "gradient",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-areaOpacity"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "areaOpacity",
        column_label: "areaOpacity",
        label: "Area · Fill opacity",
        internal_type: "string",
        default_value: "0.25",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-useSeriesColors"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "useSeriesColors",
        column_label: "useSeriesColors",
        label: "Colors · Use per-series colors",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-colorScheme"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "colorScheme",
        column_label: "colorScheme",
        label: "Colors · Color scheme",
        internal_type: "string",
        default_value: "custom",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-customColorPalette"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "customColorPalette",
        column_label: "customColorPalette",
        label: "Colors · Color palette",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-xAxisLabel"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "xAxisLabel",
        column_label: "xAxisLabel",
        label: "X-axis · Title",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-xAxisFormat"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "xAxisFormat",
        column_label: "xAxisFormat",
        label: "X-axis · Tick format",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-xMin"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "xMin",
        column_label: "xMin",
        label: "X-axis · Minimum",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-xMax"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "xMax",
        column_label: "xMax",
        label: "X-axis · Maximum",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-xTickRotation"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "xTickRotation",
        column_label: "xTickRotation",
        label: "X-axis · Tick label rotation",
        internal_type: "string",
        default_value: "0",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-xTickInterval"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "xTickInterval",
        column_label: "xTickInterval",
        label: "X-axis · Tick label interval",
        internal_type: "string",
        default_value: "1",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-maxXTicks"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "maxXTicks",
        column_label: "maxXTicks",
        label: "X-axis · Max tick labels",
        internal_type: "string",
        default_value: "0",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-showXGridlines"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "showXGridlines",
        column_label: "showXGridlines",
        label: "X-axis · Show gridlines",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-yAxisLabel"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "yAxisLabel",
        column_label: "yAxisLabel",
        label: "Y-axis · Title",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-yScaleType"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "yScaleType",
        column_label: "yScaleType",
        label: "Y-axis · Scale type",
        internal_type: "string",
        default_value: "linear",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-yMin"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "yMin",
        column_label: "yMin",
        label: "Y-axis · Minimum",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-yMax"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "yMax",
        column_label: "yMax",
        label: "Y-axis · Maximum",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-clampOverflowIndicator"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "clampOverflowIndicator",
        column_label: "clampOverflowIndicator",
        label: "Y-axis · Mark clipped points",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-yTickCount"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "yTickCount",
        column_label: "yTickCount",
        label: "Y-axis · Tick count",
        internal_type: "string",
        default_value: "5",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-yAxisTickValues"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "yAxisTickValues",
        column_label: "yAxisTickValues",
        label: "Y-axis · Explicit tick values",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-yAxisFormat"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "yAxisFormat",
        column_label: "yAxisFormat",
        label: "Y-axis · Label format",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-showGridlines"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "showGridlines",
        column_label: "showGridlines",
        label: "Y-axis · Show gridlines",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-gridColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "gridColor",
        column_label: "gridColor",
        label: "Y-axis · Gridline color",
        internal_type: "string",
        default_value: "#e5e7eb",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-axisColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "axisColor",
        column_label: "axisColor",
        label: "Axes · Line color",
        internal_type: "string",
        default_value: "#6b7280",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-axisTextColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "axisTextColor",
        column_label: "axisTextColor",
        label: "Axes · Text color",
        internal_type: "string",
        default_value: "#6b7280",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-axisFontSize"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "axisFontSize",
        column_label: "axisFontSize",
        label: "Axes · Font size",
        internal_type: "string",
        default_value: "12",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-axisFontFamily"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "axisFontFamily",
        column_label: "axisFontFamily",
        label: "Axes · Font family",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-legendShow"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "legendShow",
        column_label: "legendShow",
        label: "Legend · Show legend",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-legendPosition"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "legendPosition",
        column_label: "legendPosition",
        label: "Legend · Position",
        internal_type: "string",
        default_value: "bottom",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-legendFontSize"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "legendFontSize",
        column_label: "legendFontSize",
        label: "Legend · Font size",
        internal_type: "string",
        default_value: "12",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-legendInteractive"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "legendInteractive",
        column_label: "legendInteractive",
        label: "Legend · Clickable to toggle series",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-showDataLabels"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "showDataLabels",
        column_label: "showDataLabels",
        label: "Data label · Show data labels",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-valueLabelPosition"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "valueLabelPosition",
        column_label: "valueLabelPosition",
        label: "Data label · Position",
        internal_type: "string",
        default_value: "above",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-dataLabelFormat"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "dataLabelFormat",
        column_label: "dataLabelFormat",
        label: "Data label · Label format",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-dataLabelColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "dataLabelColor",
        column_label: "dataLabelColor",
        label: "Data label · Label color",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-dataLabelFontSize"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "dataLabelFontSize",
        column_label: "dataLabelFontSize",
        label: "Data label · Font size",
        internal_type: "string",
        default_value: "12",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-referenceLineValue"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "referenceLineValue",
        column_label: "referenceLineValue",
        label: "Reference line · Value",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-referenceLineColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "referenceLineColor",
        column_label: "referenceLineColor",
        label: "Reference line · Color",
        internal_type: "string",
        default_value: "#ef4444",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-referenceLineLabel"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "referenceLineLabel",
        column_label: "referenceLineLabel",
        label: "Reference line · Label",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-showTrendLine"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "showTrendLine",
        column_label: "showTrendLine",
        label: "Trend line · Show trend line",
        internal_type: "boolean",
        default_value: "false",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-trendLineColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "trendLineColor",
        column_label: "trendLineColor",
        label: "Trend line · Color",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-tooltipShow"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "tooltipShow",
        column_label: "tooltipShow",
        label: "Tooltip · Show tooltip",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-tooltipMode"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "tooltipMode",
        column_label: "tooltipMode",
        label: "Tooltip · Mode",
        internal_type: "string",
        default_value: "axis",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-showCrosshair"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "showCrosshair",
        column_label: "showCrosshair",
        label: "Tooltip · Crosshair guide",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-tooltipTemplate"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "tooltipTemplate",
        column_label: "tooltipTemplate",
        label: "Tooltip · Template",
        internal_type: "string",
        default_value: "<strong>{label}</strong><br/>{swatch}{seriesName}: {formattedValue}",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-dateFormat"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "dateFormat",
        column_label: "dateFormat",
        label: "Tooltip · Date format",
        internal_type: "string",
        default_value: "%b %-d, %Y",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-tooltipFollowCursor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "tooltipFollowCursor",
        column_label: "tooltipFollowCursor",
        label: "Tooltip · Follow cursor",
        internal_type: "boolean",
        default_value: "true",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-tooltipBackground"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "tooltipBackground",
        column_label: "tooltipBackground",
        label: "Tooltip · Background color",
        internal_type: "string",
        default_value: "rgba(17,24,39,0.92)",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-tooltipTextColor"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "tooltipTextColor",
        column_label: "tooltipTextColor",
        label: "Tooltip · Text color",
        internal_type: "string",
        default_value: "#ffffff",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-tooltipFontSize"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "tooltipFontSize",
        column_label: "tooltipFontSize",
        label: "Tooltip · Font size",
        internal_type: "string",
        default_value: "12",
        max_length: 255,
        active: true,
    },
})

Record({
    $id: Now.ID["attr-displayConfig"],
    table: "sys_ux_lib_component_attr",
    data: {
        model: lineChartComponent,
        name: `var__m_sys_ux_lib_component_attr_${lineChartComponent.$id}`,
        element: "displayConfig",
        column_label: "displayConfig",
        label: "Data · Display config (Metrics Portal)",
        internal_type: "string",
        max_length: 255,
        active: true,
    },
})
