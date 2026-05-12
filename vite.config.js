import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  base: "/HW-16-react",
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
