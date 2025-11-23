import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CounterState {
  value: number[]
}

const initialState: CounterState = {
  value: [12, 45, 32],
}

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value = [...state.value, 5]
      console.log(state.value)
    },
    decrement: (state) => {
      state.value -= 1
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload
    },
    reset: (state) => {
      state.value = 0
    },
  },
})

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions
export default counterSlice.reducer
