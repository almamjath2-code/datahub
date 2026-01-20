'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import axios from 'axios'
import Header from '../../../components/Header'

interface PostDetails {
  id: number
  title: string
  description: string
  businessType: string
  analysisGoal: string
  requiredTools: string[]
  dataType: string
  skills: string[]
  postedDate: string
}

export default function PostDetails() {
  const params = useParams()
  const id = params.id as string
  const [post, setPost] = useState<PostDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPostDetails()
  }, [id])

  const fetchPostDetails = async () => {
    try {
      // Mock API call
      const response = await axios.get(`/api/posts/${id}`)
      setPost(response.data)
    } catch (err) {
      setError('Failed to load post details')
      // Mock data
      setPost({
        id: parseInt(id),
        title: 'Sales Data Analysis',
        description: 'Analyze sales data to identify trends and opportunities.',
        businessType: 'Retail',
        analysisGoal: 'Increase sales by 20%',
        requiredTools: ['Python', 'Tableau'],
        dataType: 'Excel',
        skills: ['Python', 'Pandas'],
        postedDate: '2024-01-15'
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center">Loading...</div>
  if (error || !post) return <div className="text-center text-red-500">{error || 'Post not found'}</div>

  return (
    <div className="min-h-screen bg-secondary">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <p className="text-gray-700 mb-4">{post.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">Business Type</h2>
              <p>{post.businessType}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">Analysis Goal</h2>
              <p>{post.analysisGoal}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">Required Tools</h2>
              <p>{post.requiredTools.join(', ')}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2">Data Type</h2>
              <p>{post.dataType}</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <button className="bg-primary text-white px-6 py-2 rounded hover:bg-blue-600 transition">
              Download Data
            </button>
            <button className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition">
              Contact Client
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}