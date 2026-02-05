import { createSlice } from '@reduxjs/toolkit'
import { nanoid } from 'nanoid'

const initialState = {
  items: [
    { id: '1', title: 'Morning Mist', artist: 'A. Composer', moodTags: ['calm','focus'], bpmRange: { low: 40, high: 60 } },
    { id: '2', title: 'City Pulse', artist: 'B. Producer', moodTags: ['energetic'], bpmRange: { low: 90, high: 110 } }
  ]
}

const soundscapesSlice = createSlice({
  name: 'soundscapes',
  initialState,
  reducers: {
    addSoundscape: {
      reducer(state, action){
        state.items.push(action.payload)
      },
      prepare({ title, artist, moodTags = [], bpmLow = 60, bpmHigh = 80 }){
        return { payload: { id: nanoid(), title, artist, moodTags, bpmRange: { low: Number(bpmLow), high: Number(bpmHigh) } } }
      }
    },
    removeSoundscape(state, action){
      const id = action.payload
      state.items = state.items.filter(s => s.id !== id)
    }
  }
})

export const { addSoundscape, removeSoundscape } = soundscapesSlice.actions

// selector: filter term will be in state.filter.term
export const selectAllSoundscapes = state => state.soundscapes.items

export const selectFilteredSoundscapes = (state) => {
  const term = (state.filter?.term || '').trim().toLowerCase()
  let list = state.soundscapes.items.slice()
  if(term){
    list = list.filter(s => (s.moodTags || []).some(tag => String(tag).toLowerCase().includes(term)))
  }
  // Sort by BPM low ascending (numeric)
  list.sort((a,b) => (a.bpmRange?.low || 0) - (b.bpmRange?.low || 0))
  return list
}

export default soundscapesSlice.reducer
