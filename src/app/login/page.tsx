"use client"
import { useAuth } from '@/hooks/useAuth'
import { useForm } from 'react-hook-form'

type Values = { identifier: string }

export default function LoginPage() {
  const { login, status, error } = useAuth()
  const { register, handleSubmit } = useForm<Values>({ defaultValues: { identifier: '' } })
  const onSubmit = (v: Values) => login(v.identifier)
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <input className="rounded border p-2" placeholder="Username or Email" {...register('identifier', { required: true })} />
        <button type="submit" className="cursor-pointer rounded bg-black px-4 py-2 text-white">Login</button>
      </form>
      {status === 'loading' && <div className="mt-4">Signing in...</div>}
      {status === 'error' && <div className="mt-4 text-red-600">{error}</div>}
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