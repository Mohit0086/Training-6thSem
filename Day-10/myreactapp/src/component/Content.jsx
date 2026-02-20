import React from 'react'
import { User } from './User'
export const Content = ({ person }) => {
    const age = 10;
  return (
     <>
        <h1>{person.name}</h1>
        <h2>{person.email}</h2>
        <User age={age}/>
     </>
  )
}
