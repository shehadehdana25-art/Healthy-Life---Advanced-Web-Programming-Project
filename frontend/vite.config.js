import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

export default defineConfig({
  base: '/Healthy-Life---Advanced-Web-Programming-Project/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})