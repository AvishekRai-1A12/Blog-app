"use client"
import { Controller, useForm } from 'react-hook-form'
import { useAddPostMutation, useUpdatePostMutation } from '@/features/postsApi'
import { useRouter } from 'next/navigation'
import EditorJsEditor from './EditorJsEditor'

type Values = { title: string; body: string }

export default function PostForm({ id, initial }: { id?: number; initial?: Values }) {
  const { register, handleSubmit, control } = useForm<Values>({ defaultValues: initial || { title: '', body: '' } })
  const [addPost] = useAddPostMutation()
  const [updatePost] = useUpdatePostMutation()
  const router = useRouter()

  const onSubmit = async (v: Values) => {
    if (id) {
      await updatePost({ id, data: v }).unwrap()
    } else {
      await addPost({ userId: 1, title: v.title, body: v.body }).unwrap()
    }
    router.replace('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <input className="rounded border p-2" placeholder="Title" {...register('title', { required: true })} />
      <Controller
        name="body"
        control={control}
        rules={{ required: true }}
        render={({ field }) => (
          <EditorJsEditor value={field.value} onChange={field.onChange} />
        )}
      />
      <button type="submit" className="cursor-pointer rounded bg-black px-4 py-2 text-white">Save</button>
    </form>
  )
}