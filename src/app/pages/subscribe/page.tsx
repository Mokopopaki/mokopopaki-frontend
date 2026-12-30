"use client"
import { SubmitEvent, useState } from "react"
import { redirect } from "next/navigation"

export default function Subscribe() {
    const [innertext, setInnertext] = useState<string>("Subscribe")

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()

        setInnertext("Thank you !")
        setTimeout(() => {
            redirect("/")
        }, 1500)
    }

    return (
        <div id="subscription-form" className="text-big">
            <form className="vertical" style={{width: "20vw"}} onSubmit={handleSubmit}>
                <div className="horizontal" style={{columnGap: "5px"}}>
                    <div className="vertical" style={{width: "3em", textAlign: "end"}}>
                        <label htmlFor="email">Email:</label>
                        <label htmlFor="name">Name:</label>
                    </div>

                    <div className="vertical">
                        <input 
                            type="email" 
                            name="email" 
                            className="plain-input"
                            style={{fontFamily: "Dotmatrix !important"}}
                            required
                        />
                        <input 
                            type="text" 
                            name="name" 
                            className="plain-input"
                            style={{fontFamily: "Dotmatrix !important"}}
                            required
                        />
                    </div>
                </div>

                <input 
                    type="submit" 
                    value={innertext} 
                    className="plain-input text-big" 
                    style={{
                        width: "12vw", 
                        cursor: "pointer",
                        marginTop: "1em"
                    }}
                />
            </form>
        </div>
    )
}