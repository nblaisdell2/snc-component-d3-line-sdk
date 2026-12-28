# D3 Line Chart, built with the ServiceNow SDK

A pilot port of [`snc-component-d3-line`](https://github.com/nblaisdell2/snc-component-d3-line) from `snc ui-component` to the
ServiceNow SDK (Fluent). It is a UI Builder component plus the server code that feeds it, deployed
as one scoped app.

- Scope: `x_2356682_line_sdk`
- Component tag: `x-2356682-line-chart-sdk`
- In UI Builder: **D3 Line Chart (SDK)**

The scope uses the vendor prefix of the PDI it targets (`2356682`), not the original chart's
(`1295779`). The two charts share no records and can be installed side by side.

## Commands

```bash
npm install
npm run dev       # local preview with live reload: http://localhost:8081
npm run build     # bundle, generate Fluent, build and check the app
npm run deploy    # install the last build on the default `now-sdk auth` instance
```

`npm run deploy` does not build first, so run `npm run build` before it.

## How it fits together

```
src/component/  ──bundle.mjs───▶ ui-dist/index.js ────────────┐
now-ui.json     ──generate.mjs─▶ src/fluent/component/        ├─▶ now-sdk build ─▶ dist/app/*.xml
                                 from-manifest/               │
src/fluent/, src/server/ ─────────────────────────────────────┘
```

| Path | What it holds |
| --- | --- |
| `src/component/` | The chart. Same code as the original apart from the tag and the CSS file. |
| `now-ui.json` | Properties and events, in the same format as the original project. |
| `src/fluent/component/library.now.ts` | The JavaScript asset and the custom element. |
| `src/fluent/component/ui-builder.now.ts` | The macroponent (property panel, events) and toolbox tile. |
| `src/fluent/component/from-manifest/` | Generated from `now-ui.json`. Do not edit. |
| `src/fluent/data/` | Script Include, two Transform data resources and their ACLs. |
| `src/fluent/security/roles.now.ts` | The role required to run the data resources. |
| `src/fluent/generated/keys.ts` | Maps `Now.ID` names to `sys_id`s. Written by the SDK. **Commit it.** |
| `example/` | The dev harness used by `npm run dev`. |

## Changing the chart

- **Behaviour:** edit `src/component/`.
- **A property:** update `now-ui.json`, the `PROPERTIES` block in `src/component/index.js`, and the
  read in `src/component/chart.js`.
- **An event:** update `now-ui.json`, then import it in `ui-builder.now.ts` and add it to
  `dispatched_events`.

Removing a property makes the next build produce a delete record for it, which removes it from the
instance on install. `npm run build` lists every delete.

## Things that will bite you

**The bundle's import lines have a required layout.** The platform rewrites component imports when it
serves them: `ui-core` becomes `servicenowUiCore` from `ui-mega`. Every working component checked on
the PDI stores one `import*as x from"…";` per line, followed by `/*__ESM_BODY_START__*/`. Loading the
standalone `ui-core` module without that rewrite fails. The platform also wraps the code in its own
loader, which reads `window.__TECTONIC__<component>`, so the bundle sets that too. See `scripts/esbuild-options.mjs`.

**A successful build can still contain bad records.** In SDK 4.15.0, an array of records in a list
field type-checks and builds, but is written as `[object Object]`. `scripts/check-build.mjs` fails the
build when that happens.

**Do not run `now-sdk transform` over the JavaScript asset.** When tried on the original chart's
records, it dropped the assets and marked them for deletion.

## Checking an install

1. Open `https://<instance>/uxasset/externals/x-2356682-line-chart-sdk/index.jsdbx`. The first lines
   should import from `@servicenow/ui-mega`. If they still say `ui-core`, the platform did not rewrite
   the asset and the chart will not load.
2. In UI Builder, add **D3 Line Chart (SDK)** to a page. It should draw sample data.
3. Add the **D3 Line Chart Data (SDK)** data resource and bind `@data.<resource>.output` to
   _Data · Series data_.

## Known limits

- **Performance Analytics data is untested.** On the PDI the app can query `pa_scores` and `PAScorecard`
  exists in its scope, but the PDI has no collected scores to chart.
- **The data resources need the `x_2356682_line_sdk.data_viewer` role** (or admin). Without it, a bound
  chart gets no data for that user. The original let any signed-in user run them. Grant the role with
  care: the resources accept any table and filter, and `GlideAggregate` does not apply row ACLs, so a
  holder can count or sum records they cannot read.
- `npm run dev` loads platform modules from the instance in `package.json` (`config.instance`).
  Override it with `SN_INSTANCE`.
