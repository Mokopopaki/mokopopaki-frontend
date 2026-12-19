
"use client"
import Link from "next/link"
import PageLabel from "@/components/PageLabel"

export default function Imprint() {
    return(
        <>
            <PageLabel />
            <div className="overflow-container text-big">
                <p style={{marginBottom: "1px"}}>Website by Ford Jones</p>
                <Link href={"https://github.com/ford-jones/"} className="plain-link">
                    https://github.com/ford-jones/
                </Link>
            </div>
        </>
    )
}