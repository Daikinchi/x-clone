import { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { TweetForm } from '../components/TweetForm'
import { Timeline } from '../components/Timeline'

export function HomePage() {
  const [refresh, setRefresh] = useState(0)

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="max-w-xl mx-auto">
        <TweetForm onPosted={() => setRefresh((n) => n + 1)} />
        <Timeline refresh={refresh} />
      </main>
    </div>
  )
}
