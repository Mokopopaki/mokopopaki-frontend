"use client"

import PageLabel from "@/components/PageLabel"
import Libraries from "@/components/Libraries"
import { useContext } from "react"
import { DataContext, SiteData } from "@/components/Provider"
import PublishedContent, { MokopopakiContent } from "@/components/PublishedContent"

export default function PrintedMatter() {
    const context = useContext(DataContext) as SiteData
    const publications: Array<MokopopakiContent> = context.publications

    /* Extract and deduplicate years, then reorder from newest-oldest */
    const years: Array<string> = [...new Set(publications.map((publication) => publication.year.toString()))]
    const iota: Array<string> = years.sort((a, b) => Number(a) - Number(b)).reverse()

    /* Group exhibitions by year */
    let publicationHistory: Array<Array<MokopopakiContent>> = []
    iota.map((year) => {
        const retrospective = publications.filter((publication) => publication.year.toString() == year)
        publicationHistory.push(retrospective)
    })
    console.log("History: ", publicationHistory)
    return(
        <>
        <PageLabel />
        <div className="horizontal" style={{width: "100vw", justifyContent: "space-between"}}>
            <div className="container">
                {publicationHistory.map((publications: Array<MokopopakiContent>, i: number) => (
                    <div className="vertical text-big" key={i}>
                        <p style={{marginLeft: "3.5em", marginTop: "5px", marginBottom: "5px"}}>{publications[0].year}</p>
                        {publications.map((publication: MokopopakiContent, j: number) => (
                            <PublishedContent
                                key={j}
                                year={publication.year}
                                body={publication.body}
                                title={publication.title}
                                link={publication.link}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <Libraries />
        </div>
        </>
    )
}