import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const normalizeBase = (value: string | undefined) => {
  if (!value?.trim()) return '/'
  const trimmed = value.trim()
  if (trimmed === '/') return '/'
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}/`
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = normalizeBase(env.VITE_BASE_PATH || '/portfolio/')
  return {
    base,
    plugins: [react()],
  }
})
