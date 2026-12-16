"use client"

export default function Subscribe() {
    return (
        <form style={{display: "flex", flexDirection: "column", width: "20vw"}}>
            <div style={{display: "flex", flexDirection: "row"}}>
                <label htmlFor="name">Name:</label>
                <input type="text" name="name" />
            </div>

            <div style={{display: "flex", flexDirection: "row"}}>
                <label htmlFor="email">Email:</label>
                <input type="email" name="email" />
            </div>

            <input type="submit" value="Subscribe" style={{width: "5vw"}}/>
        </form>
    )
}