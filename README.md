# Microsoft Power BI — TelemetryOS Application

Embed Microsoft Power BI **publish-to-web** reports on TelemetryOS digital signage displays. Configure a report URL in Settings and the app renders it full-screen in the render zone, with optional display toggles and automatic refresh.

## Features

### Power BI Publish-to-Web
- **Embed URL** — Paste any Power BI publish-to-web URL from the Power BI service
- **Supported hosts** — `app.powerbi.com` and `*.pbidedicated.windows.net` (Power BI Report Server / dedicated capacity)
- **URL validation** — Invalid or non-HTTPS URLs are rejected with a clear error in Settings

### Display Options
- **Show Page Tabs** — Toggle the Power BI page tabs (bottom navigation); default on
- **Show Filter Pane** — Toggle the filter pane in the embedded report
- **Show Navigation Pane** — Stored in settings for future use (Power BI embed params may support it later)

### Refresh
- **Refresh interval** — Reload the iframe every **5–1440 minutes** (configurable via number input and slider)
- **Default** — 15 minutes
- Iframe is destroyed and recreated on each refresh to ensure a clean load

### Render Behavior
- **Full-zone iframe** — Report fills the TelemetryOS render zone (100% width/height, no border)
- **Load timeout** — 20 seconds; if the iframe does not load, the view stays empty until the next refresh or URL change
- **Unconfigured / invalid** — If no URL is set or the URL is invalid, the render view shows nothing (transparent)

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

## Development

Run the TelemetryOS development server:

```bash
npm run dev
```

Or run Vite directly (no TelemetryOS CLI):

```bash
npm run dev:direct
```

The app will be available at:
- **Render view:** `http://localhost:3000/render` (or the port shown by `tos serve`)
- **Settings view:** `http://localhost:3000/settings`

## Building for Production

```bash
npm run build
```

## Application Structure

```
src/
├── hooks/
│   └── store.ts          # Instance store: embed URL, refresh interval, display toggles
├── utils/
│   └── powerbi.ts        # buildPowerBiEmbedUrl(), isValidEmbedUrl()
├── views/
│   ├── Render.tsx        # Full-screen Power BI iframe + load/refresh logic
│   ├── Render.css        # Layout for .powerbi-render and iframe container
│   ├── Settings.tsx      # Settings UI: URL, refresh interval, display options
│   └── Settings.css      # Settings page styles
├── App.tsx               # React Router: /render, /settings
├── index.tsx             # Entry point
└── index.css             # Global styles
```

## Configuration (Settings)

| Setting | Description |
|--------|-------------|
| **Power BI Embed URL** | Publish-to-web URL (e.g. `https://app.powerbi.com/view?r=eyJrIjoi...`) |
| **Refresh Interval (minutes)** | 5–1440; how often the iframe is reloaded |
| **Show Navigation Pane** | Left navigation (stored; param added when supported) |
| **Show Filter Pane** | Filter pane in the report |
| **Show Page Tabs** | Bottom page tabs in the report |

## Technical Details

### SDK Usage
- `useUiScaleToSetRem(1)` — Responsive scaling in the render view
- `createUseInstanceStoreState()` — Persisted settings (embed URL, refresh interval, display toggles)
- Settings components from `@telemetryos/sdk/react` — Container, headings, fields, inputs, slider, switches

### Power BI URL
- Query params are appended to the embed URL: `navContentPaneEnabled` (page tabs), `filterPaneEnabled` (filter pane)
- Only HTTPS URLs for `powerbi.com` or `pbidedicated.windows.net` are accepted

### Dependencies
- **React 19**, **React Router DOM 7**, **Vite 6**, **TypeScript 5**
- **@telemetryos/sdk** and **@telemetryos/cli** for TelemetryOS integration

## Author

Max

## Version

1.0.0
