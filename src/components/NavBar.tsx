"use client"
import Link from "next/link"

export default function NavBar() {
    return (
        <div style={{
            display: "flex", 
            flexDirection: "column",
            textAlign: "end",
            marginRight: "4em",
            width: "30vw",
            fontSize: "16px"
        }}>
            <div>
                <p>Archive</p>
                <Link href={"mailto:umere@mokopopaki.co.nz"} style={{textDecorationLine: "none", color: "white"}}>
                    <p>Contact</p>
                </Link>
                <Link href={"/pages/exhibitions"} style={{textDecorationLine: "none", color: "white"}}>
                    <p>Exhibitions</p>
                </Link>
                <Link href={"https://www.instagram.com/mokopopaki"} style={{textDecorationLine: "none", color: "white"}}>
                    <p>Instagram</p>
                </Link>
                <Link href={"/pages/press"} style={{textDecorationLine: "none", color: "white"}}>
                    <p>Press</p>
                </Link>
                <Link href={"/pages/printed-matter"} style={{textDecorationLine: "none", color: "white"}}>
                    <p>Printed Matter</p>
                </Link>
                <Link href={"/pages/subscribe"} style={{textDecorationLine: "none", color: "white"}}>
                    <p>Subscribe</p>
                </Link>
                <p>William Austin</p>
            </div>
            <Link href={"/pages/imprint"} style={{textDecorationLine: "none", color: "white", marginTop: "3vh"}}>
              <p>Imprint</p>
            </Link>
        </div>
    )
}