import { useAuth } from '../context/AuthContext'

export function Navbar() {
  const { user, signOut } = useAuth()

  const username = user?.email?.split('@')[0] ?? ''

  return (
    <header className="sticky top-0 z-10 bg-black/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between">
        <span className="text-white font-bold text-xl">𝕏</span>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm">@{username}</span>
          <button
            onClick={signOut}
            className="text-sm text-gray-400 hover:text-white border border-gray-600 hover:border-gray-400 rounded-full px-4 py-1 transition"
          >
            ログアウト
          </button>
        </div>
      </div>
    </header>
  )
}
