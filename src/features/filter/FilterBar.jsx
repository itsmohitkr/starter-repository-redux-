import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilterTerm, selectFilterTerm } from './filter.slice'

export default function FilterBar(){
  const dispatch = useDispatch()
  const term = useSelector(selectFilterTerm)

  return (
    <div style={{marginTop:12}}>
      <label>Filter by Mood Tag:{' '}
        <input value={term} onChange={e=>dispatch(setFilterTerm(e.target.value))} placeholder="e.g. focus" />
      </label>
    </div>
  )
}
