
"use client"
import Link from "next/link"
import PageLabel from "@/components/PageLabel"

export default function Imprint() {
    return(
        <div>
            <PageLabel />
            <div className="vertical" style={{margin: "1em"}}>
                <p>Website by Ford Jones</p>
                <Link href={"https://github.com/ford-jones/"} style={{textDecorationLine: "none", color: "white"}}>
                    https://github.com/ford-jones/
                </Link>
            </div>
        </div>
    )
}