import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio of Islambek Asylbekov, showcasing projects in Python, Web Development, and educational technology.",
  keywords:
    "Islambek Asylbekov, Portfolio, Python Developer, Web Development, Computer Science, Projects",
  authors: [{ name: "Islambek Asylbekov" }],
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  openGraph: {
    title: "My New Site Name - Portfolio & Projects",
    description: "Explore projects and skills of Islambek Asylbekov",
    type: "website",
    url: "https://yournewdomain.com",
    siteName: "My New Site Name",
  },
  twitter: {
    card: "summary_large_image",
    title: "My New Site Name - Portfolio & Projects",
    description: "Explore projects and skills of Islambek Asylbekov",
    site: "@YourTwitterHandle",
    creator: "@YourTwitterHandle",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
