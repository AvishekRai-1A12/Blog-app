"use client"
import AuthGuard from '@/components/AuthGuard'
import Loader from '@/components/Loader'
import ErrorState from '@/components/ErrorState'
import { usePost } from '@/hooks/usePosts'
import { useParams } from 'next/navigation'
import { renderEditorJsHtml } from '@/utils/editor'

export default function ViewPostPage() {
  const params = useParams()
  const id = Number(params.id)
  const { post, isLoading, isError, error } = usePost(id)
  return (
    <AuthGuard>
      <div className="mx-auto max-w-3xl px-4 py-8">
        {isLoading && <Loader />}
        {isError && <ErrorState message={(error as any)?.message} />}
        {post && (
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h1 className="mb-4 text-3xl font-bold">{post.title}</h1>
            <div
              className="prose"
              dangerouslySetInnerHTML={{
                __html: String(post.body).trim().startsWith('{')
                  ? renderEditorJsHtml(String(post.body))
                  : String(post.body)
              }}
            />
          </div>
        )}
      </div>
    </AuthGuard>
  )
}