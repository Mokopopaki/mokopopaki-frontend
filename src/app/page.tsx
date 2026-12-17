"use client"

import Artists from "@/components/Artists"
import NavBar from "@/components/NavBar"

export default function Home() {  
  return (
    <div className="vertical">
        <div id="home-container" className="horizontal">
            <div style={{width: "70vw"}}>
              <h2 className="text-big" style={{marginLeft: "2em"}}>Mokopōpaki</h2>
            </div>
            <NavBar />
        </div>
        <Artists />
    </div>
  )
}