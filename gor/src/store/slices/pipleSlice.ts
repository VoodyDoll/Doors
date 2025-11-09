import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Piple from '../../modules/Piple'

interface PipleState {
  pipleList: Piple[]
}

const initialState: PipleState = {
  pipleList: [],
}

const pipleSlice = createSlice({
  name: 'piple',
  initialState,
  reducers: {
    addPiple: (state, action: PayloadAction<Piple>) => {
      state.pipleList.push(action.payload)
    },
    removePiple: (state, action: PayloadAction<number>) => {
      state.pipleList = state.pipleList.filter((_, index) => index !== action.payload)
    },
    clearPipleList: (state) => {
      state.pipleList = []
    },
  },
})

export const { addPiple, removePiple, clearPipleList } = pipleSlice.actions
export default pipleSlice.reducer

