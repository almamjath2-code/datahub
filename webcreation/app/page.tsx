import Header from '../components/Header'
import Feed from '../components/Feed'

export default function Home() {
  return (
    <div className="min-h-screen bg-secondary">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Feed />
      </main>
    </div>
  )
}