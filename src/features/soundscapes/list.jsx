import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { selectFilteredSoundscapes, removeSoundscape } from './soundscapes.slice'

export default function SoundscapeList(){
  const list = useSelector(selectFilteredSoundscapes)
  const dispatch = useDispatch()

  return (
    <div style={{marginTop:12}}>
      <h3>Soundscapes</h3>
      {list.length===0 && <div>No soundscapes</div>}
      {list.map(s=> (
        <div key={s.id} className="soundscape">
          <div><strong>{s.title}</strong> — {s.artist}</div>
          <div>Tags: {(s.moodTags||[]).join(', ')}</div>
          <div>BPM: {s.bpmRange?.low} - {s.bpmRange?.high}</div>
          <button onClick={()=>dispatch(removeSoundscape(s.id))}>Delete</button>
        </div>
      ))}
    </div>
  )
}
