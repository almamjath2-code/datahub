'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import Header from '../../../components/Header'
import PostCard from '../../../components/PostCard'

interface Post {
  id: number
  title: string
  dataType: string
  skills: string[]
  postedDate: string
}

export default function AnalystDashboard() {
  const [posts, setPosts] = useState<Post[]>([])
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([])
  const [skills, setSkills] = useState<string[]>([])
  const [selectedSkill, setSelectedSkill] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPosts()
  }, [])

  useEffect(() => {
    filterPosts()
  }, [posts, selectedSkill, searchTerm])

  const fetchPosts = async () => {
    try {
      // Mock API call
      const response = await axios.get('/api/posts')
      setPosts(response.data)
      // Extract unique skills
      const allSkills = response.data.flatMap((post: Post) => post.skills)
      setSkills([...new Set(allSkills)])
    } catch (err) {
      setError('Failed to load posts')
      // Mock data
      const mockPosts = [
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
      ]
      setPosts(mockPosts)
      setSkills(['Python', 'Pandas', 'SQL', 'Data Analysis'])
    } finally {
      setLoading(false)
    }
  }

  const filterPosts = () => {
    let filtered = posts
    if (selectedSkill) {
      filtered = filtered.filter(post => post.skills.includes(selectedSkill))
    }
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    setFilteredPosts(filtered)
  }

  if (loading) return <div className="text-center">Loading...</div>
  if (error) return <div className="text-center text-red-500">{error}</div>

  return (
    <div className="min-h-screen bg-secondary">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-3xl font-bold mb-6">Analyst Dashboard</h1>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by keyword"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 p-2 border rounded"
            />
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="p-2 border rounded"
            >
              <option value="">All Skills</option>
              {skills.map(skill => (
                <option key={skill} value={skill}>{skill}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          {filteredPosts.length === 0 && (
            <p className="text-center text-gray-500 mt-6">No posts match your criteria.</p>
          )}
        </div>
      </main>
    </div>
  )
}