import { configureStore } from '@reduxjs/toolkit'
import soundscapesReducer from '../features/soundscapes/soundscapes.slice'
import filterReducer from '../features/filter/filter.slice'
import featuredReducer from '../features/featured/featured.slice'

export const store = configureStore({
  reducer: {
    soundscapes: soundscapesReducer,
    filter: filterReducer,
    featured: featuredReducer
  }
})
