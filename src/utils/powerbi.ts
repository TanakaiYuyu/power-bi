/**
 * Build the Power BI iframe URL with display options.
 * PRD: {embedUrl}&navContentPaneEnabled={true|false}&filterPaneEnabled={true|false}
 * navContentPaneEnabled = page tabs (bottom). filterPaneEnabled = filter pane.
 * Show Navigation Pane (left) is stored in settings; add a param if Power BI supports it.
 */
export function buildPowerBiEmbedUrl(
  embedUrl: string,
  _showNavPane: boolean,
  showFilterPane: boolean,
  showPageTabs: boolean
): string {
  const trimmed = embedUrl.trim()
  if (!trimmed) return ''

  const separator = trimmed.includes('?') ? '&' : '?'
  const params = new URLSearchParams()
  params.set('navContentPaneEnabled', String(showPageTabs))
  params.set('filterPaneEnabled', String(showFilterPane))
  return `${trimmed}${separator}${params.toString()}`
}

export function isValidEmbedUrl(url: string): boolean {
  const trimmed = url.trim()
  if (!trimmed) return false
  try {
    const u = new URL(trimmed)
    return u.protocol === 'https:' && (u.hostname.endsWith('powerbi.com') || u.hostname.endsWith('pbidedicated.windows.net'))
  } catch {
    return false
  }
}
