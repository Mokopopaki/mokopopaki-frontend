
"use client"
import Link from "next/link"
import PageLabel from "@/components/PageLabel"

export default function Imprint() {
    return(
        <>
            <PageLabel />
            <div className="overflow-container text-big" style={{margin: "2em"}}>
                <p style={{marginTop: "12px", marginBottom: "1px"}}>Website by Ford Jones</p>
                <Link href={"https://github.com/ford-jones/"} className="plain-link">
                    https://github.com/ford-jones/
                </Link>
            </div>
        </>
    )
}