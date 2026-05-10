import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Tweet } from './Tweet'

interface TweetData {
  id: string
  user_id: string
  content: string
  created_at: string
  profiles: { username: string } | null
}

interface TimelineProps {
  refresh: number
}

export function Timeline({ refresh }: TimelineProps) {
  const [tweets, setTweets] = useState<TweetData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTweets = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('tweets')
        .select('*, profiles(username)')
        .order('created_at', { ascending: false })

      if (!error && data) {
        setTweets(data as TweetData[])
      }
      setLoading(false)
    }

    fetchTweets()
  }, [refresh])

  if (loading) {
    return (
      <div className="text-center py-12 text-gray-500">読み込み中...</div>
    )
  }

  if (tweets.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        まだつぶやきがないで。最初の一言を投稿してな！
      </div>
    )
  }

  return (
    <div>
      {tweets.map((tweet) => (
        <Tweet
          key={tweet.id}
          tweet={tweet}
          onDeleted={() => setTweets((prev) => prev.filter((t) => t.id !== tweet.id))}
        />
      ))}
    </div>
  )
}
