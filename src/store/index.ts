import { configureStore } from '@reduxjs/toolkit'
import CompensationReducer from 'store/slices/CompensationSlice'

const store = configureStore({
  reducer: { compensationData: CompensationReducer },
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>

export default store