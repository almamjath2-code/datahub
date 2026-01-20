'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    router.push('/')
  }

  return (
    <header className="bg-primary text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          DataHub
        </Link>
        <div className="space-x-4">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-white text-primary px-4 py-2 rounded hover:bg-gray-100 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" className="bg-white text-primary px-4 py-2 rounded hover:bg-gray-100 transition">
                Login
              </Link>
              <Link href="/signup" className="bg-white text-primary px-4 py-2 rounded hover:bg-gray-100 transition">
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}