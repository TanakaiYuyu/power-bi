import {
  SettingsContainer,
  SettingsDivider,
  SettingsError,
  SettingsField,
  SettingsHeading,
  SettingsInputFrame,
  SettingsLabel,
  SettingsSliderFrame,
  SettingsSwitchFrame,
} from '@telemetryos/sdk/react'
import {
  useEmbedUrlStoreState,
  useRefreshIntervalStoreState,
  useShowNavigationPaneStoreState,
  useShowFilterPaneStoreState,
  useShowPageTabsStoreState,
} from '../hooks/store'
import { isValidEmbedUrl } from '../utils/powerbi'
import './Settings.css'

const REFRESH_MIN = 5
const REFRESH_MAX = 1440
const REFRESH_DEFAULT = 15

function clampRefreshMinutes(value: number): number {
  return Math.max(REFRESH_MIN, Math.min(REFRESH_MAX, Math.round(value)))
}

const Settings: React.FC = () => {
  const [, embedUrl, setEmbedUrl] = useEmbedUrlStoreState()
  const [, refreshInterval, setRefreshInterval] = useRefreshIntervalStoreState()
  const [, showNavPane, setShowNavPane] = useShowNavigationPaneStoreState()
  const [, showFilterPane, setShowFilterPane] = useShowFilterPaneStoreState()
  const [, showPageTabs, setShowPageTabs] = useShowPageTabsStoreState()

  const handleRefreshChange = (raw: string) => {
    const num = parseInt(raw, 10)
    if (Number.isNaN(num)) {
      setRefreshInterval(REFRESH_DEFAULT)
      return
    }
    setRefreshInterval(clampRefreshMinutes(num))
  }

  return (
    <div className="settings-page">
      <SettingsContainer>
        <SettingsHeading>Dashboard Source</SettingsHeading>
        <SettingsField>
          <SettingsLabel>Power BI Embed URL</SettingsLabel>
          <SettingsInputFrame>
            <input
              type="url"
              value={embedUrl}
              onChange={(e) => setEmbedUrl(e.target.value)}
              placeholder="https://app.powerbi.com/view?r=eyJrIjoi..."
            />
          </SettingsInputFrame>
          {embedUrl.trim() && !isValidEmbedUrl(embedUrl) && (
            <SettingsError>Enter a valid Power BI publish-to-web URL (https://app.powerbi.com/... or *.pbidedicated.windows.net)</SettingsError>
          )}
        </SettingsField>
        <SettingsField>
          <SettingsLabel>Refresh Interval (minutes)</SettingsLabel>
          <SettingsInputFrame>
            <input
              type="number"
              min={REFRESH_MIN}
              max={REFRESH_MAX}
              value={refreshInterval}
              onChange={(e) => handleRefreshChange(e.target.value)}
              placeholder={String(REFRESH_DEFAULT)}
            />
          </SettingsInputFrame>
          <SettingsSliderFrame>
            <input
              type="range"
              min={REFRESH_MIN}
              max={REFRESH_MAX}
              step={1}
              value={Math.min(REFRESH_MAX, Math.max(REFRESH_MIN, refreshInterval))}
              onChange={(e) => setRefreshInterval(clampRefreshMinutes(Number(e.target.value)))}
            />
            <span>{refreshInterval} min</span>
          </SettingsSliderFrame>
        </SettingsField>

        <SettingsDivider />

        <SettingsHeading>Display Options</SettingsHeading>
        <SettingsField>
          <SettingsLabel>Show Navigation Pane</SettingsLabel>
          <SettingsSwitchFrame>
            <input
              type="checkbox"
              checked={showNavPane}
              onChange={(e) => setShowNavPane(e.target.checked)}
            />
          </SettingsSwitchFrame>
        </SettingsField>
        <SettingsField>
          <SettingsLabel>Show Filter Pane</SettingsLabel>
          <SettingsSwitchFrame>
            <input
              type="checkbox"
              checked={showFilterPane}
              onChange={(e) => setShowFilterPane(e.target.checked)}
            />
          </SettingsSwitchFrame>
        </SettingsField>
        <SettingsField>
          <SettingsLabel>Show Page Tabs</SettingsLabel>
          <SettingsSwitchFrame>
            <input
              type="checkbox"
              checked={showPageTabs}
              onChange={(e) => setShowPageTabs(e.target.checked)}
            />
          </SettingsSwitchFrame>
        </SettingsField>
      </SettingsContainer>
    </div>
  )
}

export default Settings
