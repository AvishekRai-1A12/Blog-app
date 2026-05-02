"use client"
import { Provider } from 'react-redux'
import { store } from '@/store/store'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { rehydrate } from '@/features/authSlice'
import { getCookie } from '@/utils/cookies'

function RehydrateAuth() {
  const dispatch = useDispatch()
  useEffect(() => {
    const token = getCookie('token')
    dispatch(rehydrate(token ? { token } : null))
  }, [dispatch])
  return null
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <RehydrateAuth />
      {children}
    </Provider>
  )
}