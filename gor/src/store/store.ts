import { configureStore } from '@reduxjs/toolkit'
import pipleReducer from './slices/pipleSlice'
import counterReducer from './slices/counterSlice'

export const store = configureStore({
  reducer: {
    piple: pipleReducer,
    counter: counterReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
