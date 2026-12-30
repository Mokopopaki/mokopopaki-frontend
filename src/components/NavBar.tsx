"use client"
import Link from "next/link"

export default function NavBar() {
    return (
        <div id="navigator" className="vertical text-big">
            <div id="external-links">
                <Link href={"https://www.contemporaryartlibrary.org/venue/mokopopaki-10539"} className="plain-link">
                    <p className="navigator-link">Archive</p>
                </Link>
                <Link href={"mailto:umere@mokopopaki.co.nz"} className="plain-link">
                    <p className="navigator-link">Contact</p>
                </Link>
                <Link href={"/pages/exhibitions"} className="plain-link">
                    <p className="navigator-link">Exhibitions</p>
                </Link>
                <Link href={"https://www.instagram.com/mokopopaki"} className="plain-link">
                    <p className="navigator-link">Instagram</p>
                </Link>
                <Link href={"/pages/press"} className="plain-link">
                    <p className="navigator-link">Press</p>
                </Link>
                <Link href={"/pages/printed-matter"} className="plain-link">
                    <p className="navigator-link">Printed Matter</p>
                </Link>
                <Link href={"/pages/subscribe"} className="plain-link">
                    <p className="navigator-link">Subscribe</p>
                </Link>
                <Link href={"https://williamaustin.gallery/artists/mokopopaki"} className="plain-link">
                    <p className="navigator-link">William Austin</p>
                </Link>
            </div>
            <Link href={"/pages/imprint"} className="plain-link text-small">
              <p>Imprint</p>
            </Link>
        </div>
    )
}