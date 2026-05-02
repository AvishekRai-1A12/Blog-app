import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com' }),
  tagTypes: ['Posts', 'Post'],
  endpoints: builder => ({
    getPosts: builder.query<Post[], { page?: number; limit?: number; q?: string }>({
      query: ({ page = 1, limit = 10, q }) => {
        const params = new URLSearchParams()
        params.set('_page', String(page))
        params.set('_limit', String(limit))
        if (q) params.set('q', q)
        return `posts?${params.toString()}`
      },
      providesTags: result =>
        result
          ? [
              ...result.map(p => ({ type: 'Post' as const, id: p.id })),
              { type: 'Posts' as const, id: 'LIST' },
            ]
          : [{ type: 'Posts' as const, id: 'LIST' }],
    }),
    getPost: builder.query<Post, number>({
      query: id => `posts/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Post', id }],
    }),
    addPost: builder.mutation<Post, Partial<Post>>({
      query: body => ({ url: 'posts', method: 'POST', body }),
      invalidatesTags: [{ type: 'Posts', id: 'LIST' }],
    }),
    updatePost: builder.mutation<Post, { id: number; data: Partial<Post> }>({
      query: ({ id, data }) => ({ url: `posts/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: (_r, _e, arg) => [{ type: 'Post', id: arg.id }],
    }),
    deletePost: builder.mutation<{ success: boolean }, number>({
      query: id => ({ url: `posts/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Posts', id: 'LIST' }],
    }),
  }),
})

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = postsApi