import type { Metadata } from "next"
import DataProvider from "@/components/Provider"

import '../../public/main.css'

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
      </head>
      <body>
        <DataProvider>
          {children}
        </DataProvider>
      </body>
    </html>
  )
}