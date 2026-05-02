"use client"
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="cursor-pointer font-semibold">Blog</Link>
        <nav className="flex items-center gap-4">
          <Link href="/dashboard" className="cursor-pointer">Dashboard</Link>
          <Link href="/posts/new" className="cursor-pointer">New Post</Link>
        </nav>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <button onClick={logout} className="cursor-pointer rounded bg-black px-3 py-1 text-white">Logout</button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login" className="cursor-pointer rounded bg-black px-3 py-1 text-white">Login</Link>
              <Link href="/register" className="cursor-pointer rounded bg-black px-3 py-1 ml-2 text-white">Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}