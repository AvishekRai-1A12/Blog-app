"use client"
import { useCallback } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { loginFailure, loginStart, loginSuccess, logout } from '@/features/authSlice'
import type { RootState } from '@/store/store'
import { useRouter } from 'next/navigation'
import { deleteCookie, setCookie } from '@/utils/cookies'

export function useAuth() {
  const dispatch = useDispatch()
  const router = useRouter()
  const { token, status, error } = useSelector((s: RootState) => s.auth)

  const login = useCallback(async (identifier: string) => {
    dispatch(loginStart())
    try {
      const res = await axios.get('https://jsonplaceholder.typicode.com/users')
      const found = (res.data as any[]).find(u => u.username === identifier || u.email === identifier)
      if (!found) throw new Error('User not found')
      const fake = btoa(JSON.stringify({ uid: found.id, ts: Date.now() }))
      setCookie('token', fake)
      dispatch(loginSuccess({ token: fake }))
      router.replace('/dashboard')
    } catch (e: any) {
      dispatch(loginFailure(e?.message || 'Login failed'))
    }
  }, [dispatch, router])

  const doLogout = useCallback(() => {
    deleteCookie('token')
    dispatch(logout())
    router.replace('/login')
  }, [dispatch, router])

  const isAuthenticated = !!token

  const requireAuth = useCallback(() => {
    if (!isAuthenticated) router.replace('/login')
  }, [isAuthenticated, router])

  return { token, status, error, isAuthenticated, login, logout: doLogout, requireAuth }
}