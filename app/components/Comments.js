"use client"
import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import Link from "next/link"

export default function Comments({ postId, initialComments }) {
  const [comments, setComments] = useState(initialComments)
  const [content, setContent] = useState("")
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function handleComment() {
    if (!content.trim()) return
    setLoading(true)

    const { error } = await supabase.from("comments").insert({
      post_id: postId,
      user_id: user.id,
      user_email: user.email,
      content
    })

    if (!error) {
      // Refresh comments
      const { data } = await supabase
        .from("comments")
        .select("*")
        .eq("post_id", postId)
        .order("created_at", { ascending: false })
      setComments(data || [])
      setContent("")
    }

    setLoading(false)
  }

  async function handleDelete(id) {
    await supabase.from("comments").delete().eq("id", id)
    setComments(comments.filter(c => c.id !== id))
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        Comments ({comments.length})
      </h2>

      {/* Comment input */}
      {user ? (
        <div className="mb-8">
          <textarea
            placeholder="Write a comment..."
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleComment}
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 text-sm"
          >
            {loading ? "Posting..." : "Post Comment"}
          </button>
        </div>
      ) : (
        <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
          <p className="text-gray-500 text-sm">
            <Link href="/login" className="text-blue-500 hover:underline">Login</Link>
            {" "}or{" "}
            <Link href="/signup" className="text-blue-500 hover:underline">Sign up</Link>
            {" "}to leave a comment
          </p>
        </div>
      )}

      {/* Comments list */}
      {comments.length === 0 ? (
        <p className="text-gray-400 text-sm">No comments yet. Be the first!</p>
      ) : (
        <div className="flex flex-col gap-4">
          {comments.map(comment => (
            <div key={comment.id} className="border-b border-gray-100 pb-4 last:border-0">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <span className="text-sm font-medium text-gray-800">{comment.user_email}</span>
                  <span className="text-xs text-gray-400 ml-2">
                    {new Date(comment.created_at).toLocaleDateString("en-IN", {
                      year: "numeric", month: "short", day: "numeric"
                    })}
                  </span>
                </div>
                {/* Show delete only for own comments */}
                {user?.id === comment.user_id && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="text-xs text-red-400 hover:text-red-600"
                  >
                    Delete
                  </button>
                )}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{comment.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}