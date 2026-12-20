"use client"

export type PublicationText = {
    year: string,
    authors: string,
    title: string,
    // location: string,
    city: string,
    publisher: string,
    properties: string
}

export default function Publication(props: PublicationText) {
    return(
        <div key={props.title}>
            <p className="text-packed" style={{marginTop: "12px"}}>{props.authors}</p>
            <p className="text-packed">{`"${props.title}". ${props.city}: ${props.publisher}`}</p>
            <p className="text-packed" style={{marginBottom: "12px"}}>{props.properties}</p>
        </div>
    )
}