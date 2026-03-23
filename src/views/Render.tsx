import { useRef, useEffect, useCallback, useState } from 'react'
import { useUiScaleToSetRem } from '@telemetryos/sdk/react'
import {
  useEmbedUrlStoreState,
  useRefreshIntervalStoreState,
  useShowNavigationPaneStoreState,
  useShowFilterPaneStoreState,
  useShowPageTabsStoreState,
} from '../hooks/store'
import { buildPowerBiEmbedUrl, isValidEmbedUrl } from '../utils/powerbi'
import './Render.css'

const IFRAME_LOAD_TIMEOUT_MS = 20000

const Render: React.FC = () => {
  useUiScaleToSetRem(1)

  const [, embedUrl] = useEmbedUrlStoreState()
  const [, refreshIntervalMinutes] = useRefreshIntervalStoreState()
  const [, showNavPane] = useShowNavigationPaneStoreState()
  const [, showFilterPane] = useShowFilterPaneStoreState()
  const [, showPageTabs] = useShowPageTabsStoreState()

  const visibleContainerRef = useRef<HTMLDivElement>(null)
  const refreshTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const loadTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const loadAttemptIdRef = useRef(0)
  const [hasContent, setHasContent] = useState(false)

  const buildUrl = useCallback(() => {
    return buildPowerBiEmbedUrl(embedUrl, showNavPane, showFilterPane, showPageTabs)
  }, [embedUrl, showNavPane, showFilterPane, showPageTabs])

  const loadIframe = useCallback(() => {
    const url = buildUrl()
    const container = visibleContainerRef.current
    if (!url || !container) return

    // Stage 2: show nothing while loading the next iframe.
    while (container.firstChild) container.removeChild(container.firstChild)
    setHasContent(false)
    if (loadTimeoutRef.current) {
      clearTimeout(loadTimeoutRef.current)
      loadTimeoutRef.current = null
    }

    const attemptId = ++loadAttemptIdRef.current
    let timedOut = false

    const newIframe = document.createElement('iframe')
    newIframe.setAttribute('title', 'Power BI Report')
    newIframe.style.width = '100%'
    newIframe.style.height = '100%'
    newIframe.style.border = 'none'

    const hiddenWrapper = document.createElement('div')
    hiddenWrapper.style.position = 'absolute'
    hiddenWrapper.style.left = '-9999px'
    hiddenWrapper.style.top = '0'
    hiddenWrapper.style.width = '100%'
    hiddenWrapper.style.height = '100%'
    hiddenWrapper.style.visibility = 'hidden'
    hiddenWrapper.appendChild(newIframe)
    document.body.appendChild(hiddenWrapper)

    const cleanupHidden = () => {
      try {
        if (hiddenWrapper.parentNode) hiddenWrapper.parentNode.removeChild(hiddenWrapper)
      } catch {
        // ignore
      }
    }

    const onLoad = () => {
      if (attemptId !== loadAttemptIdRef.current) {
        cleanupHidden()
        return
      }
      if (timedOut) {
        cleanupHidden()
        return
      }

      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current)
        loadTimeoutRef.current = null
      }

      while (container.firstChild) container.removeChild(container.firstChild)
      container.appendChild(newIframe)
      setHasContent(true)
      cleanupHidden()
    }

    const onTimeout = () => {
      // If a newer attempt started, just cleanup.
      if (attemptId !== loadAttemptIdRef.current) {
        cleanupHidden()
        return
      }

      timedOut = true
      loadTimeoutRef.current = null
      cleanupHidden()

      // Stay empty after timeout (fully transparent).
      while (container.firstChild) container.removeChild(container.firstChild)
      setHasContent(false)
    }

    loadTimeoutRef.current = setTimeout(onTimeout, IFRAME_LOAD_TIMEOUT_MS)
    newIframe.addEventListener('load', onLoad, { once: true })
    newIframe.src = url
  }, [buildUrl])

  // Initial load and when URL/settings change
  useEffect(() => {
    if (!isValidEmbedUrl(embedUrl)) {
      // Invalidate any in-flight load handlers.
      loadAttemptIdRef.current += 1
      setHasContent(false)
      if (visibleContainerRef.current) {
        while (visibleContainerRef.current.firstChild) {
          visibleContainerRef.current.removeChild(visibleContainerRef.current.firstChild)
        }
      }
      return
    }
    loadIframe()
  }, [embedUrl, showNavPane, showFilterPane, showPageTabs, loadIframe])

  // Refresh on interval: destroy and recreate iframe
  useEffect(() => {
    if (!isValidEmbedUrl(embedUrl)) return
    const ms = Math.max(5, Math.min(1440, refreshIntervalMinutes)) * 60 * 1000
    refreshTimerRef.current = setInterval(() => {
      loadIframe()
    }, ms)
    return () => {
      // Invalidate any in-flight load handlers when interval stops.
      loadAttemptIdRef.current += 1
      if (refreshTimerRef.current) {
        clearInterval(refreshTimerRef.current)
        refreshTimerRef.current = null
      }
      if (loadTimeoutRef.current) {
        clearTimeout(loadTimeoutRef.current)
        loadTimeoutRef.current = null
      }
    }
  }, [embedUrl, refreshIntervalMinutes, loadIframe])

  // Unconfigured or invalid: fully transparent (render nothing)
  if (!embedUrl.trim()) return null
  if (!isValidEmbedUrl(embedUrl)) return null

  return (
    <div className="powerbi-render">
      <div
        ref={visibleContainerRef}
        className="powerbi-render__iframe-container"
        style={{ opacity: hasContent ? 1 : 0 }}
        aria-hidden={!hasContent}
      />
    </div>
  )
}

export default Render
