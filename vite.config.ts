import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '', // Caminhos relativos para Cloudflare Pages
  build: {
    // Otimizações para Cloudflare Pages
    outDir: 'dist',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
        },
      },
    },
    // Otimizações de assets
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1000,
    // Compatibilidade com Cloudflare Pages
    target: 'es2015',
  },
  // Otimizações de desenvolvimento
  server: {
    hmr: {
      overlay: false,
    },
  },
  // Otimizações de dependências
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
}) 