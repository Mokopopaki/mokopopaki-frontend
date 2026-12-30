import { TypedObject } from "sanity"
import { PortableText } from "@portabletext/react"

export type MokopopakiContent = {
    year: number,
    title: string,
    body: TypedObject | Array<TypedObject>,
    link: string
}

export default function PublishedContent(props: MokopopakiContent) {
    //  TODO:
    //  Is optionally also a link
    return(
        <>
        <div key={props.title}>
            <div className="text-big text-packed">
                <PortableText value={props.body}/>
            </div>
        </div>
        </>
    )
}