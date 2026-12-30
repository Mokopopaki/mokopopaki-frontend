"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function PageLabel() {
    const pageRoute = usePathname()
    const pageName = pageRoute
        .substring(pageRoute.lastIndexOf("/") + 1)
        .replaceAll("-", " ")

    //  TODO: this should probably be an h* header element for accessibility
    //  Make an undecorated header class
    return (
        <div id="page-label" className="horizontal">
                <Link href={"/"} className="plain-link">
                    <p className="text-small" style={{animation: "arrow-flash 2s step-start infinite"}}>
                        {"<<"}
                    </p>
                </Link>
                <p className="text-small">{`${pageName}`}</p>
        </div>
    )
}