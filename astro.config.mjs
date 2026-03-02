// @ts-check
import { defineConfig, envField, passthroughImageService } from 'astro/config'
import { loadEnv } from 'vite'

import alpinejs from '@astrojs/alpinejs'
import cloudflare from '@astrojs/cloudflare'
import icon from 'astro-icon'
import sanity from '@sanity/astro'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

const {
  PUBLIC_SANITY_PROJECT_ID = 'bghrocg0',
  PUBLIC_SANITY_DATASET = 'production'
} = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '')

export default defineConfig({
  adapter: cloudflare({
    imageService: 'cloudflare'
  }),
  env: {
    schema: {
      PUBLIC_SANITY_PROJECT_ID: envField.string({
        context: 'client',
        access: 'public',
        optional: true
      }),
      PUBLIC_SANITY_DATASET: envField.string({
        context: 'client',
        access: 'public',
        optional: true
      })
    }
  },
  image: {
    domains: ['assets.example.com']
  },
  integrations: [
    alpinejs(),
    icon({
      include: {
        'line-md': [
          'moon-to-sunny-outline-loop-transition',
          'sunny-outline-to-moon-loop-transition'
        ],
        lucide: ['chevron-down']
      }
    }),
    react(),
    sanity({
      projectId: PUBLIC_SANITY_PROJECT_ID,
      dataset: PUBLIC_SANITY_DATASET,
      useCdn: false,
      apiVersion: '2025-01-28',
      studioBasePath: '/studio'
    })
  ],
  output: 'server',
  vite: {
    plugins: [tailwindcss()]
  }
})
