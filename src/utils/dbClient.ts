import {
    createClient, 
    SanityClient, 
    type ClientConfig
} from "@sanity/client"
import { TypedObject } from "sanity"

import { ExhibtionText } from "@/components/Exhibition"
import { PublicationText } from "@/components/Publication"

export type PressText = TypedObject | Array<TypedObject>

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

export async function getExhibitions(client: SanityClient): Promise<Array<ExhibtionText> | void> {
    const FILM_QUERY = `*[_type == "exhibition"]`
    try {
        const response = await client.fetch(
          FILM_QUERY
        ) as Array<ExhibtionText>
        
        return response

    } catch (error: unknown) {
        const e = !(error instanceof Error)
        ? Error(error as string)
        : error

        console.error(e)
        console.trace(e)
    }
}

export async function getPublications(client: SanityClient): Promise<Array<PublicationText> | void> {
    const FILM_QUERY = `*[_type == "printed-matter"]`
    try {
        const response = await client.fetch(
          FILM_QUERY
        ) as Array<PublicationText>
        
        return response

    } catch (error: unknown) {
        const e = !(error instanceof Error)
        ? Error(error as string)
        : error

        console.error(e)
        console.trace(e)
    }
}

export async function getLatestPress(client: SanityClient): Promise<PressText | void> {
    const FILM_QUERY = `*[_type == "press"]`
    try {
        const response = await client.fetch(
          FILM_QUERY
        ) as Array<PressText>
        
        return response[0]

    } catch (error: unknown) {
        const e = !(error instanceof Error)
        ? Error(error as string)
        : error

        console.error(e)
        console.trace(e)
    }
}