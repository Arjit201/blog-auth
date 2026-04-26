"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function AdminPage() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    checkAuth()
    fetchPosts()
  }, [])

  async function checkAuth() {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) {
    router.push("/login")
    return
  }
  // If logged in but not admin, send them home
  if (session.user.email !== "arjitsharma201@gmail.com") {
    router.push("/")
  }
}

  async function fetchPosts() {
    const { data } = await supabase.from("posts").select("*").order("created_at", { ascending: false })
    setPosts(data || [])
  }

  async function handleSubmit() {
    if (!title || !content) return setMessage("Please fill in all fields")
    setLoading(true)

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

    const { error } = await supabase.from("posts").insert({ title, content, slug })

    if (error) {
      setMessage("Error: " + error.message)
    } else {
      setMessage("Post published!")
      setTitle("")
      setContent("")
      fetchPosts()
    }
    setLoading(false)
  }

  async function handleDelete(id) {
    await supabase.from("posts").delete().eq("id", id)
    fetchPosts()
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="text-sm text-red-500 hover:text-red-700"
          >
            Logout
          </button>
        </div>

        {/* New Post Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">New Post</h2>

          <input
            type="text"
            placeholder="Post title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Write your post content..."
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={6}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {message && <p className="text-sm text-blue-600 mb-4">{message}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Publishing..." : "Publish Post"}
          </button>
        </div>

        {/* Existing Posts */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Your Posts</h2>
          {posts.length === 0 && <p className="text-gray-400">No posts yet.</p>}
          {posts.map(post => (
            <div key={post.id} className="flex justify-between items-center py-3 border-b last:border-0">
              <div>
                <p className="font-medium text-gray-800">{post.title}</p>
                <p className="text-sm text-gray-400">/blog/{post.slug}</p>
              </div>
              <button
                onClick={() => handleDelete(post.id)}
                className="text-sm text-red-400 hover:text-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}