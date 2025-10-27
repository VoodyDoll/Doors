import React, { useState, type ChangeEvent,type FormEvent } from 'react'

const Mak = () => {
  let intialState={name:'',age:'',iq:''}
let [dated,setDated]=useState<{name:string,age:number,iq:number}>(intialState)


let handelChange=(e:ChangeEvent<HTMLInputElement>)=>{
  setDated(e.target)
  console.log(e.target)
}
let hendleSubmit=(e:FormEvent<HTMLFormElement>)=>{
  e.preventDefault()
  console.log(e.target) 
}

  return (
    <>
    <div>Mak</div>
    <form onSubmit={hendleSubmit}>
    <input type="text" placeholder='name' name='name' onChange={handelChange} value={dated.name} />
    <input type="number" placeholder='age' name='age' onChange={handelChange} value={dated.age} />
    <input type="number" placeholder='iq' name='iq' onChange={handelChange} value={dated.iq} />
    <button type='submit' >Send</button>
    </form>
    </>
  )
}

export default Mak