import { supabase } from "@/lib/supabase"
import Link from "next/link"
import { notFound } from "next/navigation"
import Comments from "@/app/components/Comments"

export default async function BlogPost({ params }) {
  const { slug } = await params

  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!post) notFound()

  const { data: comments } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", post.id)
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">

        {/* Back button */}
        <Link href="/blog" className="text-blue-500 hover:text-blue-700 text-sm mb-8 inline-block">
          ← Back to Blog
        </Link>

        {/* Post */}
        <div className="bg-white p-8 rounded-xl shadow-sm mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
          <p className="text-gray-400 text-sm mb-8">
            {new Date(post.created_at).toLocaleDateString("en-IN", {
              year: "numeric", month: "long", day: "numeric"
            })}
          </p>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>
        </div>

        {/* Comments */}
        <Comments postId={post.id} initialComments={comments || []} />

      </div>
    </div>
  )
}