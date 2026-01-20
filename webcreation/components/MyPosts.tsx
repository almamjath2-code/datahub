'use client'

import { useState, useEffect } from 'react'
import api from '../lib/api'
import PostCard from './PostCard'

interface Post {
  id: number
  title: string
  dataType: string
  skills: string[]
  postedDate: string
}

export default function MyPosts() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchMyPosts()
  }, [])

  const fetchMyPosts = async () => {
    try {
      // Mock API call
      const response = await api.get('/api/my-posts')
      const mappedPosts = response.data.map((post: any) => ({
        id: post.id,
        title: post.title,
        dataType: post.dataType,
        skills: post.skills ? post.skills.split(',') : [],
        postedDate: new Date(post.created_at).toLocaleDateString()
      }))
      setPosts(mappedPosts)
    } catch (err) {
      setError('Failed to load posts')
      // Mock data
      setPosts([
        {
          id: 1,
          title: 'Sales Data Analysis',
          dataType: 'Excel',
          skills: ['Python', 'Pandas'],
          postedDate: '2024-01-15'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center">Loading...</div>
  if (error) return <div className="text-center text-red-500">{error}</div>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Posts</h2>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}