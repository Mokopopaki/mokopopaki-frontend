"use client"

import Exhibition, {ExhibtionText} from "@/components/Exhibition"
import PageLabel from "@/components/PageLabel"

const dummyData: Array<ExhibtionText> = [
    {year: "2026", artists: "Multiple Artists", title: "Soft Sculpture", gallery: "William Austin", location: "Wellington"},
    {year: "2026", artists: "Te Maari", title: "Private View", gallery: "Toi Tauranga Art Gallery", location: "Tauranga"},
    {year: "2026", artists: "Multiple Artists", title: "Flush", gallery: "40 Anzac Ave", location: "Auckland"},
    {year: "2025", artists: "Dr P, Shiraz Sadikeen, Te Maari", title: "Artisan Chocolates", gallery: "In collaboration with Treadler", location: "Auckland"},
    {year: "2025", artists: "Jane Zusters", title: "Matters Arising", gallery: "In collaboration with Envy", location: "Wellington"},
    {year: "2025", artists: "Multiple Artists", title: "A la Torea Pango", gallery: "In collaboration with Laree Payne Gallery", location: "Hamilton"},
    {year: "2024", artists: "Te Maari", title: "Epicenter (E)", gallery: "In collaboration with Laree Payne Gallery", location: "Hamilton"},
    {year: "2024", artists: "Yllwbro, A.A.M. Bos, Dr P, Te Maari", title: "Hongerwinter", gallery: "In collaboration with Envy", location: "Wellington"}
]

export default function Exhibitions() {
    //  Extract and deduplicate showing the most recent first
    const years: Array<string> = [...new Set(dummyData.map((exhibition) => exhibition.year))]

    //  Sort exhibitions by year
    let exhibitionHistory: Array<Array<ExhibtionText>> = []
    years.map((year) => {
        const retrospective = dummyData.filter((exhibit) => exhibit.year == year)
        exhibitionHistory.push(retrospective)
    })

    return(
        <>
            <PageLabel />
            <div className="overflow-container">
                {exhibitionHistory.map((exhibitions: Array<ExhibtionText>, i: number) => (
                    <div className="vertical text-big" key={i}>
                        <p style={{marginLeft: "3em", marginTop: "5px", marginBottom: "5px"}}>{exhibitions[0].year}</p>
                        {exhibitions.map((exhibition: ExhibtionText, j: number) => (
                            <Exhibition 
                                key={j}
                                year={exhibition.year}
                                artists={exhibition.artists}
                                title={exhibition.title}
                                gallery={exhibition.gallery}
                                location={exhibition.location}
                            />
                        ))}
                    </div>
                ))}
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
                <p className="text-big">overflow</p>
            </div>
        </>
    )
}