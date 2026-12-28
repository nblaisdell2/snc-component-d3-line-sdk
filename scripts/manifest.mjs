/**
 * Pure conversions from now-ui.json to the values ServiceNow stores.
 * These reproduce what `snc ui-component` generates.
 */
export function readComponent(manifest) {
    const [[tag, component]] = Object.entries(manifest.components)
    return { tag, component }
}

/** sys_ux_macroponent.props: what UI Builder shows in the property panel. */
export const toMacroponentProps = (properties) =>
    properties.map(({ name, label, fieldType, typeMetadata, defaultValue, description }) => ({
        name,
        label,
        fieldType,
        ...(typeMetadata !== undefined && { typeMetadata }),
        ...(defaultValue !== undefined && { defaultValue }),
        description,
        valueType: 'string',
    }))

/** sys_ux_macroponent.root_component_config: passes each panel value to the component. */
export const toRootComponentConfig = (properties) =>
    Object.fromEntries(properties.map(({ name }) => [name, `@context/${name}`]))

/** One sys_ux_lib_component_attr per property. */
export const toAttribute = ({ name, label, fieldType, defaultValue }) => ({
    element: name,
    column_label: name,
    label,
    internal_type: fieldType === 'boolean' ? 'boolean' : 'string',
    ...(defaultValue !== undefined && defaultValue !== '' && {
        default_value: typeof defaultValue === 'object' ? JSON.stringify(defaultValue) : String(defaultValue),
    }),
})

/** sys_ux_event.props */
export const toEventProps = (payload = []) =>
    payload.map(({ name, label, description }) => ({ name, label, description, valueType: 'string' }))
