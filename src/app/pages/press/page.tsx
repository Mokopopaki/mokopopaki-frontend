"use client"
import PageLabel from "@/components/PageLabel"
// import { PortableText } from "@portabletext/react"

export default function Press() {
    return (
        <>
        <PageLabel />
        <div className="container text-big">
            <p className="text-packed">Dr P</p>
            <p className="text-packed">Programme Launch 2027</p>
            <p className="text-packed">Artspace Aotearoa, Auckland</p>
            <p className="text-packed">4 September - 1 October 2027</p>
            <br></br>
            <p className="text-packed">Te Maari</p>
            <p className="text-packed">{`Sonya Korohina. "A Private View" (Tauranga: Our Place, Issue 64, 2026), pp. 30-32`}</p>
        </div>
        </>

    )
}