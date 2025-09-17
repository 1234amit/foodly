import "./globals.css"
import { ReactNode } from "react"
import Link from "next/link"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

export const metadata = {
  title: "Foodly",
  description: "Food delivery with Next.js + Tailwind",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col">
        <Navbar />
        <main className="flex-1 mx-auto max-w-6xl px-4 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
