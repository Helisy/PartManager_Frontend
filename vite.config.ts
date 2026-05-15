import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import svgr from "vite-plugin-svgr"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    svgr()
  ],
    server: {
    host: '192.168.1.50', // escuta em todos os endereços, incluindo rede local
    port: 9595 // opcional, define a porta
  }
})
