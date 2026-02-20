import { defineCliConfig } from 'sanity/cli'
import { loadEnv } from 'vite'

// Load env variables from .env files
const env = loadEnv('', process.cwd(), 'PUBLIC_')

// Make variables available to sanity.config.ts via process.env
Object.assign(process.env, env)

export default defineCliConfig({
  api: {
    projectId: env.PUBLIC_SANITY_PROJECT_ID || 'bghrocg0',
    dataset: env.PUBLIC_SANITY_DATASET || 'production'
  },
  deployment: {
    appId: 'rr77jpzbxgwri3vh3mmob4nd',
    autoUpdates: false
  }
})
