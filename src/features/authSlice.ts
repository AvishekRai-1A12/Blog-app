import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  token: string | null
  status: 'idle' | 'loading' | 'authenticated' | 'error'
  error?: string
  hydrated: boolean
}

const initialState: AuthState = {
  token: null,
  status: 'idle',
  hydrated: false,
}

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart(state) {
      state.status = 'loading'
      state.error = undefined
    },
    loginSuccess(state, action: PayloadAction<{ token: string }>) {
      state.token = action.payload.token
      state.status = 'authenticated'
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.status = 'error'
      state.error = action.payload
    },
    logout(state) {
      state.token = null
      state.status = 'idle'
      state.error = undefined
    },
    rehydrate(state, action: PayloadAction<{ token: string } | null>) {
      if (action.payload?.token) {
        state.token = action.payload.token
        state.status = 'authenticated'
      }
      state.hydrated = true
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, rehydrate } = slice.actions
export const authReducer = slice.reducer