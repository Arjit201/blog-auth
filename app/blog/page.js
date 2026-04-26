import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default async function BlogPage() {
  const { data: posts } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false })

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Blog</h1>

        {posts?.length === 0 && (
          <p className="text-gray-500">No posts yet.</p>
        )}

        <div className="flex flex-col gap-4">
          {posts?.map(post => (
            <Link href={`/blog/${post.slug}`} key={post.id}>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h2>
                <p className="text-gray-500 text-sm">
                  {new Date(post.created_at).toLocaleDateString("en-IN", {
                    year: "numeric", month: "long", day: "numeric"
                  })}
                </p>
                <p className="text-gray-600 mt-2 line-clamp-2">{post.content}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}