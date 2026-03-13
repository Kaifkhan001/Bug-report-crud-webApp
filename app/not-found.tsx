"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

export default function NotFound() {
    const router = useRouter();
    return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h2>404 - Page Not Found</h2>
            <p>The page you are looking for does not exist.</p>
            <button onClick={() => router.push('/')}>Go Home</button>
        </div>
    )
}
