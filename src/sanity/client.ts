import { createClient } from '@sanity/client'

// Public read settings. The env vars can override them; without a .env file
// (a fresh clone or a new Netlify site) the playground still loads.
export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '8tzt6p0y',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
})
