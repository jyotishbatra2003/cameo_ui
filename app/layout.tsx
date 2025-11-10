import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Sidebar } from "@/components/sidebar"
import { HipaaFooter } from "@/components/hipaa-footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Cameo Dashboard",
  description: "Healthcare management made simple",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 antialiased`}>
        <div className="flex h-screen">
          <Sidebar />
          <main className="flex-1 overflow-auto">
            {children}
            <HipaaFooter />
          </main>
        </div>
      </body>
    </html>
  )
}
