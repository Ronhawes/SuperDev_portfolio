import "../styles/globals.css"
import { Inter_Tight } from "next/font/google"
import { Navbar } from "@/components/Navbar"
import Footer from "@/components/Footer"
import Social from "@/components/Social"

const interTight = Inter_Tight({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
})

export const metadata = {
  title: "Ronnie Maganga",
  description:
    "Software Engineer building scalable, high-performance applications, from backend architecture to the interface.",
  icons: { icon: "/favicon.ico" },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* overflow-x: clip, not hidden, so sticky scenes keep working. */}
      <body
        className={`${interTight.className} m-0 overflow-x-clip bg-black p-0 antialiased`}
      >
        <Navbar />
        <Social />
        {children}
        <Footer />
      </body>
    </html>
  )
}
