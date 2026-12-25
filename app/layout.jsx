"use client"
import "../styles/globals.css"
import React from "react"
import { Plus_Jakarta_Sans } from "next/font/google"
import { Navbar } from "@/components/Navbar"
import Footer from "@/components/Footer"
import Social from "@/components/Social"
import { usePathname } from "next/navigation"

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" })

export default function RootLayout({ children }) {
  const pathname = usePathname()
  const isHome = pathname === "/"

  return (
    <html lang="en">
      <head />
      <body
        className={`${jakarta.className} m-0 overflow-x-hidden bg-[#0d0d0d] p-0 antialiased`}
      >
        <Navbar />
        {/* The fixed sidebar would sit on top of the home hero text;
            the footer carries the same links there. */}
        {!isHome && <Social />}
        {children}
        <Footer />
      </body>
    </html>
  )
}
