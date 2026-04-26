"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function Navbar() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL
  useEffect(() => {
    // Get current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      checkAdmin(session?.user)
    })

    // Listen for login/logout changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      checkAdmin(session?.user ?? null) 
    })

    return () => subscription.unsubscribe()
  }, [])

  function checkAdmin(user) {
    // Check if logged in user is the admin by email
    if (user?.email === adminEmail) {
      setIsAdmin(true)
    } else {
      setIsAdmin(false)
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <nav className="bg-white shadow-sm px-8 py-4">
      <div className="max-w-3xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-gray-800 hover:text-blue-600 transition">
          My Blog
        </Link>

        {/* Links */}
        <div className="flex items-center gap-4">
          <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition text-sm">
            Blog
          </Link>

          {isAdmin && (
            <Link href="/admin" className="text-gray-600 hover:text-blue-600 transition text-sm">
              Admin
            </Link>
          )}

          {user ? (
            <>
              <span className="text-gray-400 text-sm">{user.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-50 text-red-500 px-4 py-1.5 rounded-lg text-sm hover:bg-red-100 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-600 hover:text-blue-600 transition text-sm">
                Login
              </Link>
              <Link href="/signup" className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition">
                Sign Up
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}