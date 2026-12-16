
"use client"
import Link from "next/link"

export default function Imprint() {
    return(
        <div style={{display: "flex", flexDirection: "row", columnGap: "83vw", margin: "2em", fontSize: "16px"}}>
            <div style={{display: "flex", flexDirection: "column"}}>
                <p>Website by Ford Jones</p>
                <Link href={"https://github.com/ford-jones/"} style={{textDecorationLine: "none", color: "white"}}>
                    https://github.com/ford-jones/
                </Link>
            </div>
            <p>Imprint</p>
        </div>
    )
}