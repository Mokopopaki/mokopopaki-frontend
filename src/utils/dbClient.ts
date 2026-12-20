import {
    createClient, 
    SanityClient, 
    type ClientConfig
} from "@sanity/client"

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
