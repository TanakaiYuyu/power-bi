import typescript from '@rollup/plugin-typescript'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { copyFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

// Ensure telemetry.config.json is in build output (required by TelemetryOS)
function copyTelemetryConfig() {
  return {
    name: 'copy-telemetry-config',
    closeBundle() {
      const outDir = join(process.cwd(), 'dist')
      if (existsSync(outDir)) {
        const src = join(process.cwd(), 'telemetry.config.json')
        const dest = join(outDir, 'telemetry.config.json')
        if (existsSync(src)) copyFileSync(src, dest)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    typescript(),
    react(),
    copyTelemetryConfig(),
  ],
  server: {
    port: 5173,
    strictPort: true,
  },
  optimizeDeps: {
    include: ['react', 'react-dom'],
  },
  ssr: {
    noExternal: ['@telemetryos/sdk', '@telemetryos/sdk/react', '@telemetryos/root-sdk'],
  },
})
