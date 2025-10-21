import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { format, add } from 'date-fns'


function App() {
  let solo: number = 15

  type pisa = {
    name: string,
    age?: number
  }

  let bobr: pisa = {
    name: 'horh',
    age: 12
  }
  return (
    <>
      {format(add(new Date(),{ days: 1 }), 'do MMMM yyyy')}<br/>
      {solo}
      {bobr}
    </>
  )
}

export default App
