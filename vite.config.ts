import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const apiProxy = {
  '/api/gov': {
    target: 'https://data.gov.il',
    changeOrigin: true,
    rewrite: (path: string) =>
      path.replace(/^\/api\/gov/, '/api/3/action/datastore_search'),
  },
  '/api/vin': {
    target: 'https://vpic.nhtsa.dot.gov',
    changeOrigin: true,
    rewrite: (path: string) =>
      path.replace(/^\/api\/vin/, '/api/vehicles/DecodeVinValuesExtended'),
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
})
