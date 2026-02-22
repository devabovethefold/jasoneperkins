import { defineConfig } from 'sanity'
import { media } from 'sanity-plugin-media'
import { schemaTypes } from './utilities/sanity/registry'
import { structureTool } from 'sanity/structure'

const projectId =
  (typeof import.meta !== 'undefined' &&
    import.meta.env?.PUBLIC_SANITY_PROJECT_ID) ||
  (typeof process !== 'undefined' && process.env?.PUBLIC_SANITY_PROJECT_ID) ||
  'bghrocg0'
const dataset =
  (typeof import.meta !== 'undefined' &&
    import.meta.env?.PUBLIC_SANITY_DATASET) ||
  (typeof process !== 'undefined' && process.env?.PUBLIC_SANITY_DATASET) ||
  'production'

export default defineConfig({
  projectId: projectId as string,
  dataset: dataset as string,
  plugins: [structureTool(), media()],
  schema: {
    types: schemaTypes
  },
  studioBasePath: '/studio'
})
