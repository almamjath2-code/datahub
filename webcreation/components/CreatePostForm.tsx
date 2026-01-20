'use client'

import { useState } from 'react'
import api from '../lib/api'

export default function CreatePostForm() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    businessType: '',
    analysisGoal: '',
    requiredTools: '',
    dataType: 'Excel',
    skills: ''
  })
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const data = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value)
      })
      if (file) {
        data.append('file', file)
      }

      await api.post('/api/posts', data)
      alert('Post created successfully!')
      // Reset form
      setFormData({
        title: '',
        description: '',
        businessType: '',
        analysisGoal: '',
        requiredTools: '',
        dataType: 'Excel',
        skills: ''
      })
      setFile(null)
    } catch (err) {
      setError('Failed to create post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
          rows={4}
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Business Type</label>
        <input
          type="text"
          name="businessType"
          value={formData.businessType}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Analysis Goal</label>
        <input
          type="text"
          name="analysisGoal"
          value={formData.analysisGoal}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Required Tools</label>
        <input
          type="text"
          name="requiredTools"
          value={formData.requiredTools}
          onChange={handleChange}
          placeholder="Comma separated"
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Data Type</label>
        <select
          name="dataType"
          value={formData.dataType}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="Excel">Excel</option>
          <option value="CSV">CSV</option>
          <option value="SQL">SQL</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Required Skills</label>
        <input
          type="text"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="Comma separated"
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Upload Data File</label>
        <input
          type="file"
          onChange={handleFileChange}
          accept=".xlsx,.xls,.csv,.sql"
          className="w-full p-2 border rounded"
        />
      </div>
      {error && <p className="text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="bg-primary text-white px-6 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create Post'}
      </button>
    </form>
  )
}