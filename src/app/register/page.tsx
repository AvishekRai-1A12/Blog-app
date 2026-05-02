"use client"
import { useAuth } from '@/hooks/useAuth'
import { useForm } from 'react-hook-form'

type Values = { username: string; email: string }

export default function RegisterPage() {
  const { login } = useAuth()
  const { register, handleSubmit } = useForm<Values>({ defaultValues: { username: '', email: '' } })
  const onSubmit = async (v: Values) => {
    await login(v.username || v.email)
  }
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <input className="rounded border p-2" placeholder="Username" {...register('username', { required: true })} />
        <input className="rounded border p-2" placeholder="Email" type="email" {...register('email', { required: true })} />
        <button type="submit" className="cursor-pointer rounded bg-black px-4 py-2 text-white">Create Account</button>
      </form>
      <div className="mt-6">
        <div className="mb-2 text-sm text-zinc-700">You can login using any of these emails:</div>
        <ul className="list-disc pl-6 text-sm">
          <li>Shanna@melissa.tv</li>
          <li>Sincere@april.biz</li>
          <li>Nathan@yesenia.net</li>
        </ul>
      </div>
    </div>
  )
}