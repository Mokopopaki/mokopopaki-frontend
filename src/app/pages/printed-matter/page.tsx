"use client"

import Publication, { PublicationText } from "@/components/Publication"
import PageLabel from "@/components/PageLabel"

const dummyData: Array<PublicationText> = [
    {year: "2019", authors: "Heather McPherson et al", title: "This Joyous Chaotic Place: He Waiata Tangi-a-Tahu", location: "Auckland: Mokopopaki & Spiral", properties: "84 pages: colour illustrations: 21cm"},
    {year: "2018", authors: "Roman Mitch", title: "Girls! Hit Your Hallelijah", location: "Auckland: Mokopopaki", properties: "18 pages: illustrations: 21cm"},
    {year: "2018", authors: "Ursula Christel", title: "Mother Love: He Oha na Te Whaea", location: "Auckland: Mokopopaki", properties: "14 pages: illustrations: 21cm"},
    {year: "2017", authors: "John Hodgson", title: "Kirikopuni", location: "Auckland: Mokopopaki", properties: "10 pages: illustrations: 21cm"}
]

export default function PrintedMatter() {
    //  Extract and deduplicate showing the most recent first
    const years: Array<string> = [...new Set(dummyData.map((publication) => publication.year))]

    //  Sort exhibitions by year
    let publicationHistory: Array<Array<PublicationText>> = []
    years.map((year) => {
        const retrospective = dummyData.filter((publication) => publication.year == year)
        publicationHistory.push(retrospective)
    })

    return(
        <>
        <PageLabel />
        <div className="horizontal" style={{width: "100vw", justifyContent: "space-between"}}>
            <div className="overflow-container">
                {publicationHistory.map((publications: Array<PublicationText>, i: number) => (
                    <div className="vertical text-big" key={i}>
                        <p style={{marginLeft: "3em", marginTop: "5px", marginBottom: "5px"}}>{publications[0].year}</p>
                        {publications.map((publication: PublicationText, j: number) => (
                            <Publication
                                key={j}
                                year={publication.year}
                                authors={publication.authors}
                                title={publication.title}
                                location={publication.location}
                                properties={publication.properties}
                            />
                        ))}
                    </div>
                ))}
            </div>
            {/* Might need to come back to this in future but this is how it was in the design */}
            <div className="vertical text-small overflow-container" style={{textAlign: "right", margin: "3em"}}>
                <div>
                    <p className="text-packed">ISSN 2537-8783</p>
                </div>
                <div className="vertical" style={{marginTop: "12px"}}>
                    <p className="text-packed">E H McCormick Research</p>
                    <p className="text-packed">Library and Archive,</p>
                    <p className="text-packed">Auckland</p>
                </div>
                <div className="vertical" style={{marginTop: "12px"}}>
                    <p className="text-packed">Laurel Doody Library</p>
                    <p className="text-packed">Supply, Los Angeles</p>
                </div>
                <div className="vertical" style={{marginTop: "12px"}}>
                    <p className="text-packed">Los Angeles Contemporary</p>
                    <p className="text-packed">Archive (LACA),</p>
                    <p className="text-packed">Los Angeles</p>
                </div>
                <div className="vertical" style={{marginTop: "12px"}}>
                    <p className="text-packed">Museum of New Zealand</p>
                    <p className="text-packed">Te Papa Tongarewa,</p>
                    <p className="text-packed">Wellington</p>
                </div>
                <div className="vertical" style={{marginTop: "12px"}}>
                    <p className="text-packed">National Library of New</p>
                    <p className="text-packed">Zealand, Wellington</p>
                </div>
                <div className="vertical" style={{marginTop: "12px"}}>
                    <p className="text-packed">Samoa House Library,</p>
                    <p className="text-packed">Auckland</p>
                </div>
                <div className="vertical" style={{marginTop: "12px"}}>
                    <p className="text-packed">Thomas J. Watson</p>
                    <p className="text-packed">Library, New York</p>
                </div>
            </div>
        </div>
        </>
    )
}