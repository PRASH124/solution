'use client'

import './globals.css'
import { AuthProvider } from '../contexts/AuthContext'
import Navigation from '../components/Navigation'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <AuthProvider>
          <Navigation />
          <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8 animate-fade-in">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  )
}

