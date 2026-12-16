"use client"

import Artists from "@/components/Artists"
import NavBar from "@/components/NavBar"
import Link from "next/link"

export default function Home() {  
  return (
    <div className="vertical">
        <div className="homeContent horizontal">
            <div style={{width: "70vw"}}>
              <h2 className="title">Mokopōpaki</h2>
            </div>
            <NavBar />
        </div>
        <Artists />
    </div>
  )
}