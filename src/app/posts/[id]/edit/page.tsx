"use client"
import AuthGuard from '@/components/AuthGuard'
import Loader from '@/components/Loader'
import ErrorState from '@/components/ErrorState'
import PostForm from '@/components/PostForm'
import { usePost } from '@/hooks/usePosts'
import { useParams } from 'next/navigation'

export default function EditPostPage() {
  const params = useParams()
  const id = Number(params.id)
  const { post, isLoading, isError, error } = usePost(id)
  return (
    <AuthGuard>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-semibold">Edit Post</h1>
        {isLoading && <Loader />}
        {isError && <ErrorState message={(error as any)?.message} />}
        {post && <PostForm id={post.id} initial={{ title: post.title, body: post.body }} />}
      </div>
    </AuthGuard>
  )
}
