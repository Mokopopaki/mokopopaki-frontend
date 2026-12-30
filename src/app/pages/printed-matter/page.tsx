"use client"

import Publication, { PublicationText } from "@/components/Publication"
import PageLabel from "@/components/PageLabel"
import Libraries from "@/components/Libraries"
import { useContext } from "react"
import { DataContext, SiteData } from "@/components/Provider"

/* Dummy Data */
// const publications: Array<PublicationText> = [
//     {year: "2019", authors: "Heather McPherson et al", title: "This Joyous Chaotic Place: He Waiata Tangi-a-Tahu", city: "Auckland", publisher: "Mokopopaki & Spiral", properties: "84 pages: colour illustrations: 21cm"},
//     {year: "2018", authors: "Roman Mitch", title: "Girls! Hit Your Hallelijah", city: "Auckland", publisher: "Mokopopaki", properties: "18 pages: illustrations: 21cm"},
//     {year: "2018", authors: "Ursula Christel", title: "Mother Love: He Oha na Te Whaea", city: "Auckland", publisher: "Mokopopaki", properties: "14 pages: illustrations: 21cm"},
//     {year: "2017", authors: "John Hodgson", title: "Kirikopuni", city: "Auckland", publisher: "Mokopopaki", properties: "10 pages: illustrations: 21cm"}
// ]

export default function PrintedMatter() {
    const context = useContext(DataContext) as SiteData
    const publications: Array<PublicationText> = context.publications

    /* Extract and deduplicate years, then reorder from newest-oldest */
    const years: Array<string> = [...new Set(publications.map((publication) => publication.year))]
    const iota: Array<string> = years.sort((a, b) => Number(a) - Number(b)).reverse()

    /* Group exhibitions by year */
    let publicationHistory: Array<Array<PublicationText>> = []
    iota.map((year) => {
        const retrospective = publications.filter((publication) => publication.year == year)
        publicationHistory.push(retrospective)
    })

    return(
        <>
        <PageLabel />
        <div className="horizontal" style={{width: "100vw", justifyContent: "space-between"}}>
            <div className="container">
                {publicationHistory.map((publications: Array<PublicationText>, i: number) => (
                    <div className="vertical text-big" key={i}>
                        <p style={{marginLeft: "3.5em", marginTop: "5px", marginBottom: "5px"}}>{publications[0].year}</p>
                        {publications.map((publication: PublicationText, j: number) => (
                            <Publication
                                key={j}
                                year={publication.year}
                                authors={publication.authors}
                                title={publication.title}
                                city={publication.city}
                                publisher={publication.publisher}
                                properties={publication.properties}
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