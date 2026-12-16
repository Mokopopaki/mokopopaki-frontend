"use client"

import { SubmitEvent } from "react"

export default function Subscribe() {

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        console.log("Clicked!")
    }

    return (
        <div className="subscription">
            <form className="vertical" style={{width: "20vw"}} onSubmit={handleSubmit}>
                <div className="horizontal">
                    <label htmlFor="email">Email:</label>
                    <input 
                        type="email" 
                        name="email" 
                        className="plainInput" 
                    />
                </div>

                <div className="horizontal">
                    <label htmlFor="name">Name:</label>
                    <input 
                        type="text" 
                        name="name" 
                        className="plainInput"
                    />
                </div>

                <input 
                    type="submit" 
                    value="Subscribe" 
                    className="plainInput" 
                    style={{
                        width: "10vw", 
                        cursor: "pointer",
                        marginTop: "1em"
                    }}
                />
            </form>
        </div>
    )
}