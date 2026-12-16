"use client"

import Artists from "@/components/Artists"
import NavBar from "@/components/NavBar"
import Link from "next/link"

export default function Home() {  
  return (
    <div style={{display: "flex", flexDirection: "column"}}>
        <div style={{marginTop: "2em", display: "flex", height: "85vh", flexDirection: "row"}}>
            <div style={{width: "70vw"}}>
              <h2 style={{marginLeft: "2em", fontSize: "16px"}}>Mokopōpaki</h2>
            </div>
            <NavBar />
        </div>
        <Artists />
    </div>
  )
}