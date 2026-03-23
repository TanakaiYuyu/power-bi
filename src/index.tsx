/// <reference types="vite/client" />

import './index.css'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { configure } from '@telemetryos/sdk'

// Configure SDK once before React — name must match telemetry.config.json
configure('microsoft-power-bi')

createRoot(document.querySelector('#app')!).render(<App />)
