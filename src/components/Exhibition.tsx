"use client"

export type ExhibtionText = {
    year: string,
    artists: string,
    title: string,
    gallery: string,
    location: string
}

export default function Exhibition(props: ExhibtionText) {
    return(
        <div key={props.title}>
            <p className="text-packed" style={{marginTop: "12px"}}>{props.artists}</p>
            <p className="text-packed" style={{marginBottom: "12px"}}>{`"${props.title}", ${props.gallery}, ${props.location}`}</p>
        </div>
    )
}