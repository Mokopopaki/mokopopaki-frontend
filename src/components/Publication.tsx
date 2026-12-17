"use client"

export type PublicationText = {
    year: string,
    authors: string,
    title: string,
    location: string,
    properties: string
}

export default function Publication(props: PublicationText) {
    return(
        <div key={props.title}>
            <p>{props.authors}</p>
            <p>{`"${props.title}". ${props.location}`}</p>
            <p>{props.properties}</p>
        </div>
    )
}