import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

interface TweetData {
  id: string
  user_id: string
  content: string
  created_at: string
  profiles: { username: string } | null
}

interface TweetProps {
  tweet: TweetData
  onDeleted: () => void
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'たった今'
  if (minutes < 60) return `${minutes}分前`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}時間前`
  const days = Math.floor(hours / 24)
  return `${days}日前`
}

export function Tweet({ tweet, onDeleted }: TweetProps) {
  const { user } = useAuth()
  const isOwn = user?.id === tweet.user_id
  const username = tweet.profiles?.username ?? '匿名'

  const handleDelete = async () => {
    const { error } = await supabase.from('tweets').delete().eq('id', tweet.id)
    if (!error) onDeleted()
  }

  return (
    <article className="border-b border-gray-800 px-4 py-4 hover:bg-gray-900/40 transition">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold shrink-0">
          {username[0]?.toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-bold text-white">@{username}</span>
            <span className="text-gray-500 text-sm">{timeAgo(tweet.created_at)}</span>
            {isOwn && (
              <button
                onClick={handleDelete}
                className="ml-auto text-gray-600 hover:text-red-400 text-sm transition"
              >
                削除
              </button>
            )}
          </div>
          <p className="text-gray-100 mt-1 whitespace-pre-wrap break-words">{tweet.content}</p>
        </div>
      </div>
    </article>
  )
}
