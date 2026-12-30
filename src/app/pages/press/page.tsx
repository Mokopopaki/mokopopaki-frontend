"use client"

// import PageLabel from "@/components/PageLabel"
// import { DataContext, SiteData } from "@/components/Provider"
// import { PortableText } from "@portabletext/react"
// import { useContext } from "react"

// export default function Press() {
//     const context = useContext(DataContext) as SiteData
//     const latestPress = context.press as any

//     return (
//         <>
//         <PageLabel />
//         <div className="container text-big text-packed">
//             <PortableText value={latestPress.press_update}/>
//         </div>
//         </>

//     )
// }

"use client"

import { useContext } from "react"
import { DataContext, SiteData } from "@/components/Provider"

import PageLabel from "@/components/PageLabel"
import PublishedContent, { MokopopakiContent } from "@/components/PublishedContent"

export default function Press() {
    const context = useContext(DataContext) as SiteData
    const exhibitions: Array<MokopopakiContent> = context.press

    /* Extract and deduplicate years, then reorder from newest-oldest */
    const years: Array<string> = [...new Set(exhibitions.map((exhibition) => exhibition.year.toString()))]
    const iota: Array<string> = years.sort((a, b) => Number(a) - Number(b)).reverse()
    
    /* Group exhibitions by year */
    let exhibitionHistory: Array<Array<MokopopakiContent>> = []
    iota.map((year) => {
        const retrospective = exhibitions.filter((exhibit) => exhibit.year.toString() == year)
        exhibitionHistory.push(retrospective)
    })

    return(
        <>
            <PageLabel />
            <div className="container">
                {exhibitionHistory.map((exhibitions: Array<MokopopakiContent>, i: number) => (
                    <div className="vertical text-big" key={i}>
                        <p style={{marginLeft: "3.5em", marginTop: "5px", marginBottom: "5px"}}>{exhibitions[0].year}</p>
                        {exhibitions.map((exhibition: MokopopakiContent, j: number) => (
                            <PublishedContent 
                                key={j}
                                year={exhibition.year}
                                title={exhibition.title}
                                body={exhibition.body}
                                link={exhibition.link}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </>
    )
}