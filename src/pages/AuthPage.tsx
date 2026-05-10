import { useState } from 'react'
import { AuthForm } from '../components/AuthForm'

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-full max-w-sm px-6">
        <div className="text-center mb-8">
          <span className="text-5xl font-bold text-white">𝕏</span>
          <h1 className="text-2xl font-bold text-white mt-6">
            {mode === 'login' ? 'ログイン' : 'アカウント作成'}
          </h1>
        </div>

        <AuthForm mode={mode} />

        <div className="mt-6 text-center text-gray-500">
          {mode === 'login' ? (
            <>
              アカウントを持ってない？{' '}
              <button
                onClick={() => setMode('signup')}
                className="text-blue-400 hover:underline"
              >
                新規登録
              </button>
            </>
          ) : (
            <>
              すでにアカウントがある？{' '}
              <button
                onClick={() => setMode('login')}
                className="text-blue-400 hover:underline"
              >
                ログイン
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
