"use client"

export default function Artists() {
    return (
        <div className="vertical text-big" style={{height: "18vh"}}>
            <div id="side-scroller" className="horizontal">
                <p>A.A.M. Bos </p>
                <p>Andrew Barber </p>
                <p>Angela Reading </p>
                <p>Billy Apple </p>
                <p>Carole Prentice </p>
                <p>Dr P </p>
                <p>JBB </p>
                <p>Maureen Lander </p>
                <p>PANiA! </p>
                <p>Roman Mitch </p>
                <p>Te Maari </p>
                <p>Yllwbro</p>
            </div>
            <div>
                <p id="flashing-arrows" style={{margin: "0px"}}>{"<< << <<"}</p>
            </div>
        </div>
    )
}