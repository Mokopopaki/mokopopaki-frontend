// Run sanity dev in root, notice env's, these have to be "SANITY_STUDIO_<VARIABLE>" for sanity cli to pick them up.
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schema } from './sanity/schema'

export default defineConfig({
    title: 'Mokopopaki',
    projectId: process.env.SANITY_STUDIO_PROJECT_ID as string,
    dataset: process.env.SANITY_STUDIO_DATASET as string,
    plugins: [
        structureTool()
    ],
    schema: schema,
})