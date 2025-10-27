import React, { useState, type ChangeEvent, type FormEvent, FC } from 'react'
import Piple from '../modules/Piple'
interface MakProps {
  addPiple: (newPiple: Piple) => void
}

const Mak: FC<MakProps> = ({ addPiple }) => {
  let intialState = { name: '', age: '', iq: '' }
  let [dated, setDated] = useState<{ name: string, age: number, iq: number }>(intialState)


  let handelChange = (e: ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target
    setDated({ ...dated, [name]: value })
    // console.log(name,age)
  }
  let hendleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
   let {name,age,iq}= dated
   if (name && age && iq) {
    addPiple({
      name,
      age,
      iq
    })
   }

    console.log(e.target)
  }
  console.log(dated)
  return (
    <>
      <div>Mak</div>
      <form onSubmit={hendleSubmit}>
        <input type="text" placeholder='name' name='name' onChange={handelChange} value={dated.name} />
        <input type="number" placeholder='age' name='age' onChange={handelChange} value={dated.age} />
        <input type="number" placeholder='iq' name='iq' onChange={handelChange} value={dated.iq} />
        <button type='submit'>Send</button>
      </form>
    </>
  )
}

export default Mak