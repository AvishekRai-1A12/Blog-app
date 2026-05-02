"use client"
import { useGetPostsQuery, useGetPostQuery, useAddPostMutation, useUpdatePostMutation, useDeletePostMutation } from '@/features/postsApi'

export function usePosts(params: { page?: number; limit?: number; q?: string } = {}) {
  const { data, isLoading, isError, error, refetch } = useGetPostsQuery(params)
  const [addPost, addState] = useAddPostMutation()
  const [updatePost, updateState] = useUpdatePostMutation()
  const [deletePost, deleteState] = useDeletePostMutation()
  return {
    posts: data || [],
    isLoading,
    isError,
    error,
    refetch,
    addPost,
    updatePost,
    deletePost,
    addState,
    updateState,
    deleteState,
  }
}

export function usePost(id: number) {
  const { data, isLoading, isError, error, refetch } = useGetPostQuery(id)
  const [updatePost, updateState] = useUpdatePostMutation()
  const [deletePost, deleteState] = useDeletePostMutation()
  return { post: data || null, isLoading, isError, error, refetch, updatePost, updateState, deletePost, deleteState }
}