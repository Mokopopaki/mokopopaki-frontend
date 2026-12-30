import {
    createClient, 
    SanityClient, 
    type ClientConfig
} from "@sanity/client"

import { MokopopakiContent } from "@/components/PublishedContent"

export const initClient = (): SanityClient | void => {
    try {
        const config: ClientConfig = {
            projectId: process.env.NEXT_PUBLIC_SANITY_STUDIO_PROJECT_ID, 
            dataset: process.env.NEXT_PUBLIC_SANITY_STUDIO_DATASET, 
            apiVersion: process.env.NEXT_PUBLIC_SANITY_STUDIO_API_VERSION,
            useCdn: true, // `false` if you want to ensure fresh data
        }   
    
        const client: SanityClient = createClient(config)
    
        return client
        
    } catch (error: unknown) {
        const e = !(error instanceof Error)
        ? Error(error as string)
        : error

        console.error(e)
        console.trace(e)
    }
}

export async function getExhibitions(client: SanityClient): Promise<Array<MokopopakiContent> | void> {
    const QUERY = `*[_type == "exhibition"]`
    try {
        const response = await client.fetch(
          QUERY
        ) as Array<MokopopakiContent>
        
        return response

    } catch (error: unknown) {
        const e = !(error instanceof Error)
        ? Error(error as string)
        : error

        console.error(e)
        console.trace(e)
    }
}

export async function getPublications(client: SanityClient): Promise<Array<MokopopakiContent> | void> {
    const QUERY = `*[_type == "printed-matter"]`
    try {
        const response = await client.fetch(
          QUERY
        ) as Array<MokopopakiContent>
        
        return response

    } catch (error: unknown) {
        const e = !(error instanceof Error)
        ? Error(error as string)
        : error

        console.error(e)
        console.trace(e)
    }
}

export async function getPress(client: SanityClient): Promise<Array<MokopopakiContent> | void> {
    const QUERY = `*[_type == "press"]`
    try {
        const response = await client.fetch(
          QUERY
        ) as Array<MokopopakiContent>
        
        return response

    } catch (error: unknown) {
        const e = !(error instanceof Error)
        ? Error(error as string)
        : error

        console.error(e)
        console.trace(e)
    }
}