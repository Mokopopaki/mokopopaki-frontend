import type { Metadata } from "next"

// import '../../public/output.css'
// import DataProvider from "@/components/Provider"

export const metadata: Metadata = {
  title: "Mokopōpaki",
  description: "Mokopōpaki, Auckland",
}

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en">
      <head>
        {/* <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=Anton&display=swap" rel="stylesheet"></link> */}
      </head>
      <body style={{color: "white", backgroundColor: "black", height: "100vh"}}>
          {children}
      </body>
    </html>
  )
}