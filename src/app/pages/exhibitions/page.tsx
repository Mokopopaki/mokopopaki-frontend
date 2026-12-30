"use client"

import { useContext } from "react"
import { DataContext, SiteData } from "@/components/Provider"
import Exhibition, { ExhibtionText } from "@/components/Exhibition"
import PageLabel from "@/components/PageLabel"

/* Dummy Data */
// const exhibitions: Array<ExhibtionText> = [
//     {year: "2026", artists: "Multiple Artists", title: "Soft Sculpture", gallery: "William Austin", city: "Wellington"},
//     {year: "2026", artists: "Te Maari", title: "Private View", gallery: "Toi Tauranga Art Gallery", city: "Tauranga"},
//     {year: "2026", artists: "Multiple Artists", title: "Flush", gallery: "40 Anzac Ave", city: "Auckland"},
//     {year: "2025", artists: "Dr P, Shiraz Sadikeen, Te Maari", title: "Artisan Chocolates", gallery: "In collaboration with Treadler", city: "Auckland"},
//     {year: "2025", artists: "Jane Zusters", title: "Matters Arising", gallery: "In collaboration with Envy", city: "Wellington"},
//     {year: "2025", artists: "Multiple Artists", title: "A la Torea Pango", gallery: "In collaboration with Laree Payne Gallery", city: "Hamilton"},
//     {year: "2024", artists: "Te Maari", title: "Epicenter (E)", gallery: "In collaboration with Laree Payne Gallery", city: "Hamilton"},
//     {year: "2024", artists: "Yllwbro, A.A.M. Bos, Dr P, Te Maari", title: "Hongerwinter", gallery: "In collaboration with Envy", city: "Wellington"}
// ]

export default function Exhibitions() {
    const context = useContext(DataContext) as SiteData
    const exhibitions: Array<ExhibtionText> = context.exhibitions

    /* Extract and deduplicate years, then reorder from newest-oldest */
    const years: Array<string> = [...new Set(exhibitions.map((exhibition) => exhibition.year))]
    const iota: Array<string> = years.sort((a, b) => Number(a) - Number(b)).reverse()
    
    /* Group exhibitions by year */
    let exhibitionHistory: Array<Array<ExhibtionText>> = []
    iota.map((year) => {
        const retrospective = exhibitions.filter((exhibit) => exhibit.year == year)
        exhibitionHistory.push(retrospective)
    })

    return(
        <>
            <PageLabel />
            <div className="container">
                {exhibitionHistory.map((exhibitions: Array<ExhibtionText>, i: number) => (
                    <div className="vertical text-big" key={i}>
                        <p style={{marginLeft: "3.5em", marginTop: "5px", marginBottom: "5px"}}>{exhibitions[0].year}</p>
                        {exhibitions.map((exhibition: ExhibtionText, j: number) => (
                            <Exhibition 
                                key={j}
                                year={exhibition.year}
                                artists={exhibition.artists}
                                title={exhibition.title}
                                city={exhibition.city}
                                gallery={exhibition.gallery}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </>
    )
}