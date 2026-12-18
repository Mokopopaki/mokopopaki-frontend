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
            <p style={{marginTop: "12px", marginBottom: "1px"}}>{props.authors}</p>
            <p style={{marginTop: "1px", marginBottom: "1px"}}>{`"${props.title}". ${props.location}`}</p>
            <p style={{marginTop: "1px", marginBottom: "12px"}}>{props.properties}</p>
        </div>
    )
}