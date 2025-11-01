// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { format, add } from 'date-fns'
import Astra from './components/Astra.tsx'

function App() {

  let hromos=(nim:string)=>{
    console.log(nim)
  }
let tools:string[]=['god','finger','hamm']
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
    <Astra hlay={hromos(),tools}/>

      {format(add(new Date(),{ days: 1 }), 'do MMMM yyyy')}<br/>
      {solo}
    {bobr.name}
    
    {/* <p className='hooh'></p> */}
    </>
  )
}

export default App
