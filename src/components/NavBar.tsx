"use client"
import Link from "next/link"

export default function NavBar() {
    return (
        <div className="vertical navigator">
            <div>
                <p>Archive</p>
                <Link href={"mailto:umere@mokopopaki.co.nz"} className="plainLink">
                    <p>Contact</p>
                </Link>
                <Link href={"/pages/exhibitions"} className="plainLink">
                    <p>Exhibitions</p>
                </Link>
                <Link href={"https://www.instagram.com/mokopopaki"} className="plainLink">
                    <p>Instagram</p>
                </Link>
                <Link href={"/pages/press"} className="plainLink">
                    <p>Press</p>
                </Link>
                <Link href={"/pages/printed-matter"} className="plainLink">
                    <p>Printed Matter</p>
                </Link>
                <Link href={"/pages/subscribe"} className="plainLink">
                    <p>Subscribe</p>
                </Link>
                <p>William Austin</p>
            </div>
            <Link href={"/pages/imprint"} className="plainLink" style={{marginTop: "3vh", fontSize: "14px"}}>
              <p>Imprint</p>
            </Link>
        </div>
    )
}