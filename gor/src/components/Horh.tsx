// import { Dialog } from '@headlessui/react'
import React, { useCallback, useEffect, useMemo, useState } from 'react'

const Horh = () => {

    let [fon, setFon] = useState(10)
    let [pipa, setPipa] = useState(5)
// let [dota,setDota]=useState<Boolean>(false)
    // let snow = useMemo(() => {
    //     (fon + 10) / 120
    //     return fon
    // }, [fon])
    let dog = () => {
        setFon(25)
    }
    useCallback(() => {
        return dog()
    }, [fon])

    // useEffect(()=>{
    //     console.log(fon)
    //     return ()=>{

    //     }
    // },[])

    return (
        <>
            <button onClick={() => dog()}>Okk</button>
            <button onClick={() => setPipa(pipa + 1)}>kos</button>
            <p>{fon}</p>
            {/* <p>{snow}</p> */}
            <p>{pipa}</p>
            {/* <Dialog open={dota} onClose={()=>setDota(false)}>
                <div className='dial'>
                    <Dialog.Panel className='popa'>
                        <Dialog.Title>Наше окно</Dialog.Title>
                        <div>Тут будет счастье</div>
                        <button onClick={()=>setDota(false)}>Закрыть</button>
                    </Dialog.Panel>
                </div>
            </Dialog> */}
        </>
    )
}

export default Horh