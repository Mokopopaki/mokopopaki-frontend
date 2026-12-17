"use client"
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
            <p className="text-small">{pageName}</p>
        </div>
    )
}