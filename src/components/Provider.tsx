"use client"
import { initClient, getExhibitions, getPublications, PressText, getLatestPress } from "@/utils/dbClient"
import { createContext, useState, useMemo } from "react"
import { ExhibtionText } from "./Exhibition"
import { PublicationText } from "./Publication"

export type SiteData = {
    exhibitions: Array<ExhibtionText>,
    publications: Array<PublicationText>,
    press: PressText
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
        const exhibitions = await getExhibitions(client) as Array<ExhibtionText>
        const publications = await getPublications(client) as Array<PublicationText>
        const press = await getLatestPress(client) as PressText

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