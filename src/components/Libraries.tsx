"use client"

import Link from "next/link"

// Might need to come back to this in future but this is how it was in the design
export default function Libraries() {
    return (
            <div className="vertical text-small overflow-container" style={{textAlign: "right", margin: "3.5em"}}>
                <div>
                    <p className="text-packed">ISSN 2537-8783</p>
                </div>
                <Link href="https://www.aucklandartgallery.com/explore/library-and-archive" className="plain-link">
                    <div className="vertical" style={{marginTop: "12px"}}>
                        <p className="text-packed">E H McCormick Research</p>
                        <p className="text-packed">Library and Archive</p>
                    </div>
                </Link>
                <Link href="https://ldlibrarysupply.com/" className="plain-link">
                    <div className="vertical" style={{marginTop: "12px"}}>
                        <p className="text-packed">Laurel Doody Library</p>
                        <p className="text-packed">Supply</p>
                    </div>
                
                </Link>
                <Link href="https://www.lacarchive.com/" className="plain-link">
                    <div className="vertical" style={{marginTop: "12px"}}>
                        <p className="text-packed">Los Angeles Contemporary</p>
                        <p className="text-packed">Archive (LACA)</p>
                    </div>
                </Link>
                <Link href="https://www.tepapa.govt.nz/" className="plain-link">
                    <div className="vertical" style={{marginTop: "12px"}}>
                        <p className="text-packed">Museum of New Zealand</p>
                        <p className="text-packed">Te Papa Tongarewa</p>
                    </div>
                </Link>
                <Link href="https://natlib.govt.nz/" className="plain-link">
                    <div className="vertical" style={{marginTop: "12px"}}>
                        <p className="text-packed">National Library of</p>
                        <p className="text-packed">New Zealand</p>
                    </div>
                </Link>
                <Link href="https://www.samoahouselibrary.org/" className="plain-link">
                    <div className="vertical" style={{marginTop: "12px"}}>
                        <p className="text-packed">Samoa House Library</p>
                    </div>            
                </Link>
                <Link href="https://www.metmuseum.org/departments/thomas-j-watson-library" className="plain-link">
                    <div className="vertical" style={{marginTop: "12px"}}>
                        <p className="text-packed">Thomas J. Watson</p>
                        <p className="text-packed">Library</p>
                    </div>
                </Link>
            </div>
    )
}