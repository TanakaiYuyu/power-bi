import { createUseInstanceStoreState } from '@telemetryos/sdk/react'

// Power BI embed URL (publish-to-web URL from Power BI workspace)
export const useEmbedUrlStoreState = createUseInstanceStoreState<string>('powerbi-embed-url', '')

// Refresh interval in minutes (5–1440). Stored as number; clamp in UI.
export const useRefreshIntervalStoreState = createUseInstanceStoreState<number>('powerbi-refresh-interval-minutes', 15)

// Display options — Power BI UI toggles
export const useShowNavigationPaneStoreState = createUseInstanceStoreState<boolean>('powerbi-show-nav-pane', false)
export const useShowFilterPaneStoreState = createUseInstanceStoreState<boolean>('powerbi-show-filter-pane', false)
export const useShowPageTabsStoreState = createUseInstanceStoreState<boolean>('powerbi-show-page-tabs', true)
