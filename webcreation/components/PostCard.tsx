'use client'

import Link from 'next/link'

interface Post {
  id: number
  title: string
  dataType: string
  skills: string[]
  postedDate: string
}

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
      <p className="text-gray-600 mb-2">Data Type: {post.dataType}</p>
      <p className="text-gray-600 mb-2">Skills: {post.skills.join(', ')}</p>
      <p className="text-gray-600 mb-4">Posted: {post.postedDate}</p>
      <Link href={`/post/${post.id}`} className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-600 transition">
        View Details
      </Link>
    </div>
  )
}