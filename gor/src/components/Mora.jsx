import React, { useState } from 'react'

const Mora = () => {
  const initialState = { age: '', nadir: '' }
  let [named, setNamed] = useState(initialState)

  let handelChange = (e) => {
    let { name, value } = e.target
    setNamed({ ...named, [name]: value })

  }

  let setDel = () => {
    setNamed(initialState)
  }


  return (
    <>
      <div>Mora</div>
      <input type="text" name='age' onChange={handelChange} value={named.age} /><br />
      <input type="text" name='nadir' onChange={handelChange} value={named.nadir} /><br />
      <input type="button" onClick={setDel} value='Ok' />
      {/* {console.log(named)} */}
    </>
  )
}

export default Mora