import React, { useState } from 'react'

const Mora = () => {
  let initialState = { age: '', nadir: '',iq:'',rank:'',sale:'' }
  let [named, setNamed] = useState(initialState)

  let handelChange = (e) => {
    // console.log(e.target.id)
    let { id, value } = e.target
    setNamed({ ...named, [id]: value })

  }

  let setDate = () => {
    if (named.age && named.nadir && named.iq && named.rank && named.sale) {
      console.log(named)
    }    
    setNamed(initialState)
  }


  return (
    <>
      <div>Mora</div>
      <input type="text" id='age' onChange={handelChange} value={named.age} /><br />
      <input type="text" id='nadir' onChange={handelChange} value={named.nadir} /><br />
      <input type="text" id='iq' onChange={handelChange} value={named.iq} /><br />
      <input type="text" id='rank' onChange={handelChange} value={named.rank} /><br />
      <input type="text" id='sale' onChange={handelChange} value={named.sale} /><br />
      <input type="button" onClick={setDate} value='Ok' />
      {/* {console.log(named)} */}
    </>
  )
}

export default Mora