import { hr } from 'date-fns/locale'
import React, { useState } from 'react'

const Astra = () => {

type song={
name:string,
age:number,
iq?:'mot'|'iona'
}
// let poster:'pop'|'nood'

type sword=(name:string)=>number

let kant:sword=(name)=>{
  if (name=='gor') {
    return 5
  }else{
    return 'mootant'
  }
}

let [hrom,sethrom]=useState<number>(0)

let pipa:song[]=[
  {name:'fofan',age:11},
  {name:'jooj',age:19,iq:'mot'},

]
let gor=444
  return (
    <>
    {kant('got')}
    <div>Astra</div>
    {pipa.map((item)=>{
      return(
        <>
        {gor}
        <p>{item.name}</p>     
        <p>{item.iq}</p>     
        </>

      )
    })}
    {hrom}
    <button onClick={()=>sethrom(hrom+=1)}>add</button>
    </>
  )
}
export default Astra

