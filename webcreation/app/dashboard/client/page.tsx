'use client'

import { useState } from 'react'
import Header from '../../../components/Header'
import CreatePostForm from '../../../components/CreatePostForm'
import MyPosts from '../../../components/MyPosts'

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState<'create' | 'posts'>('create')

  return (
    <div className="min-h-screen bg-secondary">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-4 py-2 rounded ${activeTab === 'create' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              Create New Post
            </button>
            <button
              onClick={() => setActiveTab('posts')}
              className={`px-4 py-2 rounded ${activeTab === 'posts' ? 'bg-primary text-white' : 'bg-gray-200'}`}
            >
              My Posts
            </button>
          </div>
          {activeTab === 'create' && <CreatePostForm />}
          {activeTab === 'posts' && <MyPosts />}
        </div>
      </main>
    </div>
  )
}