import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/qweather': {
        target: 'https://p96turjvc7.re.qweatherapi.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/qweather/, ''),
      },
    },
  },
})
