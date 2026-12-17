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
            <p>{props.artists}</p>
            <p>{`"${props.title}", ${props.gallery}, ${props.location}`}</p>
        </div>
    )
}