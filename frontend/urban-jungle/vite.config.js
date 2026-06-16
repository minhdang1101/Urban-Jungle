import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // Cần thiết để Hot Reload hoạt động tốt trên Docker (đặc biệt là Windows)
    },
    host: true, // Mở host để Docker container có thể truy cập
    strictPort: true,
    port: 5173, // Port mặc định của Vite
  }
})