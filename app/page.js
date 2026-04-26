import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">

        {/* Hero */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Hi, I'm Arjit 👋</h1>
          <p className="text-gray-500 text-lg mb-6">
            Full stack developer based in India. I build web apps and write about tech.
          </p>
          <div className="flex gap-4">
            <Link href="/blog" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Read my Blog
            </Link>
            <a href="https://github.com/yourusername" target="_blank" className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-50 transition">
              GitHub
            </a>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">About Me</h2>
          <p className="text-gray-600 leading-relaxed">
            I'm a developer who loves building things for the web. Currently learning full stack development
            with React, Node.js and Next.js. Always looking for new things to build and problems to solve.
          </p>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {["React", "Node.js", "Next.js", "JavaScript", "Supabase", "Tailwind CSS", "Git"].map(skill => (
              <span key={skill} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Projects</h2>
          <div className="flex flex-col gap-4">
            {[
              { name: "This Portfolio", desc: "Built with Next.js, Supabase and Tailwind CSS", link: "#" },
              { name: "Project 2", desc: "Short description of your project", link: "#" },
            ].map(project => (
              <div key={project.name} className="border border-gray-100 rounded-lg p-4 hover:shadow-sm transition">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{project.name}</h3>
                    <p className="text-gray-500 text-sm mt-1">{project.desc}</p>
                  </div>
                  <a href={project.link} className="text-blue-500 text-sm hover:underline">View →</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-8">
          Built with Next.js + Supabase · {new Date().getFullYear()}
        </p>

      </div>
    </div>
  )
}