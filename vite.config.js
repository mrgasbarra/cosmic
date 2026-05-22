import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Add this block to support JSX in .js files
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.js$/, 
  },
})
