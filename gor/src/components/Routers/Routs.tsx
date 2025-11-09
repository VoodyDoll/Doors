import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Fora from './Fora'
import  Zoomb  from './Zoomb'

const Routs = () => {
    return (
        <Routes>
            <Route path="/" element={<Fora />} />            
            <Route path="/zoomb" element={<Zoomb />} />
        </Routes>
    )
}

export default Routs