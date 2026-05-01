import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        service: resolve(__dirname, 'services.html'),
        scheduleconsult: resolve(__dirname, 'schedule-a-conlsult.html')
      }
    }
  }
})
