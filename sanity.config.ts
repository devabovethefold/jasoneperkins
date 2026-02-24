import { defineConfig } from 'sanity'
import { media } from 'sanity-plugin-media'
import { schemaTypes } from './utilities/sanity/registry'
import { structureTool } from 'sanity/structure'
import { structure } from './utilities/sanity/structure'

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || 'bghrocg0'
const dataset = process.env.PUBLIC_SANITY_DATASET || 'production'

export default defineConfig({
  projectId: projectId as string,
  dataset: dataset as string,
  plugins: [structureTool({ structure }), media()],
  tools: (prev) =>
    prev.map((tool) =>
      tool.name === 'media' ? { ...tool, title: 'Media' } : tool
    ),
  schema: {
    types: schemaTypes
  },
  studioBasePath: '/studio'
})
