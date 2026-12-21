"use client"
import PageLabel from "@/components/PageLabel"
import { DataContext, SiteData } from "@/components/Provider"
import { PortableText } from "@portabletext/react"
import { useContext } from "react"

export default function Press() {
    const context = useContext(DataContext) as SiteData
    const latestPress = context.press as any

    /* Dummy Data */        
    //  <p className="text-packed">Dr P</p>
    //  <p className="text-packed">Programme Launch 2027</p>
    //  <p className="text-packed">Artspace Aotearoa, Auckland</p>
    //  <p className="text-packed">4 September - 1 October 2027</p>
    //  <br></br>
    //  <p className="text-packed">Te Maari</p>
    //  <p className="text-packed">{`Sonya Korohina. "A Private View" (Tauranga: Our Place, Issue 64, 2026), pp. 30-32`}</p> 
            
    return (
        <>
        <PageLabel />
        <div className="container text-big text-packed">
            <PortableText value={latestPress.press_update}/>
        </div>
        </>

    )
}