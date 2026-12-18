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
            <p style={{marginTop: "12px", marginBottom: "1px"}}>{props.artists}</p>
            <p style={{marginTop: "1px", marginBottom: "12px"}}>{`"${props.title}", ${props.gallery}, ${props.location}`}</p>
        </div>
    )
}