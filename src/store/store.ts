import { configureStore } from '@reduxjs/toolkit'
import { authReducer } from '@/features/authSlice'
import { postsApi } from '@/features/postsApi'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(postsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch