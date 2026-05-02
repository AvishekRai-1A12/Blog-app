"use client"
import AuthGuard from '@/components/AuthGuard'
import Loader from '@/components/Loader'
import ErrorState from '@/components/ErrorState'
import Link from 'next/link'
import { useState } from 'react'
import { usePosts } from '@/hooks/usePosts'
import { editorJsToPlainText } from '@/utils/editor'

export default function DashboardPage() {
  const [page, setPage] = useState(1)
  const [q, setQ] = useState('')
  const { posts, isLoading, isError, error, refetch, deletePost } = usePosts({ page, limit: 10, q })
  return (
    <AuthGuard>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Posts</h1>
          <Link href="/posts/new" className="cursor-pointer rounded bg-black px-3 py-1 text-white">New Post</Link>
        </div>
        <input
          value={q}
          onChange={e => {
            setQ(e.target.value)
            setPage(1)
          }}
          placeholder="Search"
          className="mb-4 w-full rounded border p-2"
        />
        {isLoading && <Loader />}
        {isError && <ErrorState message={(error as any)?.message} onRetry={refetch} />}
        <ul className="grid gap-4">
          {posts.map(p => (
            <li key={p.id} className="rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md">
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-semibold">{p.title}</h2>
                <span className="text-xs text-zinc-500">#{p.id}</span>
              </div>
              <p className="mt-2 text-zinc-700">
                {String(p.body).trim().startsWith('{')
                  ? (() => {
                      const t = editorJsToPlainText(String(p.body))
                      return `${t.slice(0, 160)}${t.length > 160 ? '…' : ''}`
                    })()
                  : `${String(p.body).slice(0, 160)}${String(p.body).length > 160 ? '…' : ''}`}
              </p>
              <div className="mt-4 flex gap-3">
                <Link href={`/posts/${p.id}`} className="cursor-pointer rounded border px-3 py-1">View</Link>
                <Link href={`/posts/${p.id}/edit`} className="cursor-pointer rounded border px-3 py-1">Edit</Link>
                <button onClick={() => deletePost(p.id)} className="cursor-pointer rounded border px-3 py-1 text-red-600">Delete</button>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-3">
          <button disabled={page <= 1} onClick={() => setPage(v => v - 1)} className="cursor-pointer rounded border px-3 py-1">Prev</button>
          <span>Page {page}</span>
          <button onClick={() => setPage(v => v + 1)} className="cursor-pointer rounded border px-3 py-1">Next</button>
        </div>
      </div>
    </AuthGuard>
  )
}