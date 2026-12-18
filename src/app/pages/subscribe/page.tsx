"use client"
import { SubmitEvent } from "react"
import { redirect } from "next/navigation"

export default function Subscribe() {

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        redirect("/")
    }

    return (
        <div id="subscription-form" className="text-big">
            <form className="vertical" style={{width: "20vw"}} onSubmit={handleSubmit}>
                <div className="horizontal">
                    <label htmlFor="email">Email:</label>
                    <input 
                        type="email" 
                        name="email" 
                        className="plain-input"
                        required
                    />
                </div>

                <div className="horizontal">
                    <label htmlFor="name">Name:</label>
                    <input 
                        type="text" 
                        name="name" 
                        className="plain-input"
                        required
                    />
                </div>

                <input 
                    type="submit" 
                    value="Subscribe" 
                    className="plain-input text-big" 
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