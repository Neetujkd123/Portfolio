import { configureStore } from '@reduxjs/toolkit'
import uiReducer from './slices/uiSlice'
import portfolioReducer from './slices/portfolioSlice'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    portfolio: portfolioReducer,
  },
})

export default store
