import { createSlice } from '@reduxjs/toolkit'

const filterSlice = createSlice({
  name: 'filter',
  initialState: { term: '' },
  reducers: {
    setFilterTerm(state, action){
      state.term = action.payload
    }
  }
})

export const { setFilterTerm } = filterSlice.actions
export const selectFilterTerm = state => state.filter.term
export default filterSlice.reducer
