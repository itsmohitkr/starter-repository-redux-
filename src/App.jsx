import React from 'react'
import SoundscapeAdd from './features/soundscapes/Add'
import SoundscapeList from './features/soundscapes/list'
import FilterBar from './features/filter/FilterBar'
import Featured from './features/featured/Featured'

export default function App(){
  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>The Curator — Soundscapes</h1>
      <Featured />
      <hr />
      <FilterBar />
      <SoundscapeAdd />
      <SoundscapeList />
    </div>
  )
}
