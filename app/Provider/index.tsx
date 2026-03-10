"use client"
import { SessionProvider } from "next-auth/react"

// removed the session prop - SessionProvider handles it on its own
export default function Provider({ 
  children, 
}: { 
  children: React.ReactNode 
}) {
  return (
    <SessionProvider>
      {children}
    </SessionProvider>
  )
}
