import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Astra from './Astra'
import Redux from './Redux'
import Menu from './Menu'
import Mora from './Mora.jsx'
import Vigen from './Vigen'
import Fora from './Routers/Fora'
import Zoomb from './Routers/Zoomb'

const Roota = () => {
    return (
        <Routes>
            <Route path="/" element={<Fora />} />
            <Route path="/astra" element={<Astra />} />
            <Route path="/redux" element={<Redux />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/mora" element={<Mora />} />
            <Route path="/vigen" element={<Vigen />} />
            <Route path="/zoomb" element={<Zoomb />} />
        </Routes>
    )
}

export default Roota

