import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const MAX_CHARS = 280

interface TweetFormProps {
  onPosted: () => void
}

export function TweetForm({ onPosted }: TweetFormProps) {
  const { user } = useAuth()
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const remaining = MAX_CHARS - content.length
  const isOver = remaining < 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim() || isOver || !user) return
    setLoading(true)
    setError('')

    const { error } = await supabase
      .from('tweets')
      .insert({ user_id: user.id, content: content.trim() })

    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      setContent('')
      onPosted()
    }
  }

  return (
    <div className="border-b border-gray-800 px-4 py-4">
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="いま何してる？"
          rows={3}
          className="w-full bg-transparent text-white placeholder-gray-500 text-lg resize-none focus:outline-none"
        />
        {error && <p className="text-red-400 text-sm mb-2">{error}</p>}
        <div className="flex items-center justify-end gap-4">
          <span className={`text-sm ${isOver ? 'text-red-400' : remaining <= 20 ? 'text-yellow-400' : 'text-gray-500'}`}>
            {remaining}
          </span>
          <button
            type="submit"
            disabled={loading || !content.trim() || isOver}
            className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-5 py-2 rounded-full transition"
          >
            {loading ? '投稿中...' : 'つぶやく'}
          </button>
        </div>
      </form>
    </div>
  )
}
