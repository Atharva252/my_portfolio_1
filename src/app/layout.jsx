import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ParticleBackground from '@/components/Canvas/ParticleBackground'
import CustomCursor from '@/components/layout/CustomCursor'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Atharva - Portfolio',
  description: 'Full Stack Developer & Creative Designer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <ParticleBackground />
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
