// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { format, add } from 'date-fns'
import Astra from './components/Astra.tsx'
import { Dialog } from '@headlessui/react'
import { useState } from 'react'
function App() {
  
  let [dota,setDota]=useState<Boolean>(false)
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
<button onClick={()=>setDota(true)}>Открыть</button>
<Dialog  open={dota} onClose={()=>setDota(false)}>
                <div className='dial'>
                    <Dialog.Panel className='popa'>
                        <Dialog.Title>Наше окно</Dialog.Title>
                        <div>Тут будет счастье</div>
                        <button onClick={()=>setDota(false)}>Закрыть</button>
                    </Dialog.Panel>
                </div>
            </Dialog>


    <Astra hlay={hromos(),tools}/>

      {format(add(new Date(),{ days: 1 }), 'do MMMM yyyy')}<br/>
      {solo}
    {bobr.name}
    
    {/* <p className='hooh'></p> */}
    </>
  )
}

export default App
