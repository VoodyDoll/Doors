import { hr } from 'date-fns/locale'
import React, { useEffect, useMemo, useState } from 'react'
import Mak from './Mak'
import Piple from '..modules/Piple'
import Manipula from './Manipula'
import Redux from './Redux'
import Mora from './Mora.jsx'
import Vigen from './Vigen.js'


const Astra = () => {
 
  let [siong, setsiong] = useState<number>(0)
  let [piplelist, setPipleList] = useState<Piple[]>([])
  let addPiple = (newPiple: Piple) => {
    setPipleList([...piplelist, newPiple])
  }

  console.log('piple list>>', piplelist)
  type song = {
    name: string,
    age: number,
    iq?: 'mot' | 'iona'
  }
  // let poster:'pop'|'nood'

  type sword = (name: string) => number

  let kant: sword = (name) => {
    if (name == 'gor') {
      return 5
    } else {
      return 'mootant'
    }
  }

  let [hrom, sethrom] = useState<number>(0)

  let mot = (age: number) => {
    if (age > 10) {
      return 'pinakolada'
    }
  }

  let pipa: song[] = [
    { name: 'fofan', age: 11 },
    { name: 'jooj', age: 19, iq: 'mot' },
  ]
  let gor = 444

  // useEffect(()=> let mot = (age: number) => {
  //   if (age > 10) {
  //     return 'pinakolada'
  //   }
  // }, [siong])

  let cor = useMemo(mot, [])

  return (
    <>
    <Vigen/>
      {kant('gor')}
      <div>Astra</div>
      {pipa.map((item, index) => {
        return (
          <>


            <p key={index}>{item.name}</p>
            <p key={index}>{item.iq}</p>


          </>

        )
      })}

      {hrom}
      <button onClick={() => sethrom(hrom += 1)}>add</button>
      <button onClick={() => setsiong(siong)}>pop</button>
      <Mak addPiple={addPiple} />
      <Manipula></Manipula>
      <Redux></Redux>
      <Mora/>
    </>
  )
}
export default Astra

