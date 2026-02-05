import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchFeatured = createAsyncThunk('featured/fetch', async () => {
  const res = await axios.get('http://localhost:3004/api/featured')
  return res.data
})

const featuredSlice = createSlice({
  name: 'featured',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchFeatured.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(fetchFeatured.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchFeatured.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
  }
})

export default featuredSlice.reducer
