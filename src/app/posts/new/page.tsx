"use client"
import AuthGuard from '@/components/AuthGuard'
import PostForm from '@/components/PostForm'

export default function NewPostPage() {
  return (
    <AuthGuard>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-semibold">Create Post</h1>
        <PostForm />
      </div>
    </AuthGuard>
  )
}