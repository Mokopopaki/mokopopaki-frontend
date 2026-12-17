"use client"

import Exhibition from "@/components/Exhibition"
import PageLabel from "@/components/PageLabel"

const data = [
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
    const years = [...new Set(data.map((exhibition) => exhibition.year))]
    console.log("Year range: ", years)
    let exhibitionHistory: Array<typeof data> = []
    years.map((year) => {
        const retrospective = data.filter((exhibit) => exhibit.year == year)
        exhibitionHistory.push(retrospective)
    })
    console.log("History: ", exhibitionHistory)

    return(
        <div>
            <PageLabel />
            {exhibitionHistory.map((exhibitions, i) => (
                <div key={i}>
                    <p>{exhibitions[0].year}</p>
                    {exhibitions.map((exhibition, j) => (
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
        </div>
    )
}

// 2026
// Multiple Artists
// "Soft Sculpture", William Austin, Wellington
// Te Maari
// "Private View", Toi Tauranga Art Gallery, Tauranga
// Multiple Artists
// "Flush", 40 Anzac Ave, Auckland
// 2025
// Dr P, Shiraz Sadikeen, Te Maari
// "Artisan Chocolates", in collaboration with Treadler, Auckland
// Jane Zusters
// "Matters Arising", in collaboration with Envy, Wellington
// Multiple Artists
// "a la Torea Pango", in collaboration with Laree Payne Gallery, Hamilton
// 2024
// Te Maari
// "Epicenter (E)", in collaboration with Laree Payne Gallery, Hamilton
// Yllwbro, A.A.M. Bos, Dr P, Te Maari
// "Hongerwinter", in collaboration with Envy, Wellington
// Dr P
// "Breakfast With Broodthaers", in collaboration with Envy, Aotearoa Art Fair, Auckland