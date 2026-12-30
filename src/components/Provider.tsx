"use client"
import { createContext, useState, useMemo } from "react"

import { initClient, getExhibitions, getPublications, getPress } from "@/utils/dbClient"
import { MokopopakiContent } from "./PublishedContent"

export type SiteData = {
    exhibitions: Array<MokopopakiContent>,
    publications: Array<MokopopakiContent>,
    press: Array<MokopopakiContent>
}

export const DataContext = createContext({})

export default function DataProvider({children}: Readonly<{children: React.ReactNode}>) {
    const [data, setData] = useState<SiteData>({
        exhibitions: [],
        publications: [],
        press: []
    })

    const client = initClient()
  
    if(!client) {
      throw new Error("Failed to instantiate Sanity client.")
    }

    useMemo(async () => {
        const exhibitions = await getExhibitions(client) as Array<MokopopakiContent>
        const publications = await getPublications(client) as Array<MokopopakiContent>
        const press = await getPress(client) as Array<MokopopakiContent>

        setData({exhibitions, publications, press})
    }, [])
    
    if(!data) {
      throw new Error("Failed to retrieve data.")
    }
  
    return(
        <DataContext.Provider value={data}>
            {children}
        </DataContext.Provider>
    )
}