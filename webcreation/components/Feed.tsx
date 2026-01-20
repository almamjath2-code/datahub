'use client'

import { useState, useEffect } from 'react'
import api from '../lib/api'
import PostCard from './PostCard'

interface Post {
  id: number
  title: string
  dataType: string
  skills: string
  postedDate: string
}

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      // Mock API call - replace with actual API
      const response = await api.get('/api/posts')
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
        },
        {
          id: 2,
          title: 'Customer Survey SQL Query',
          dataType: 'SQL',
          skills: ['SQL', 'Data Analysis'],
          postedDate: '2024-01-14'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center">Loading...</div>
  if (error) return <div className="text-center text-red-500">{error}</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}