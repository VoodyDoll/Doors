import './App.css'
import { Link } from 'react-router-dom'
import Roota from './components/Roota'
import { Dialog } from '@headlessui/react'
import { useState } from 'react'

function App() {
  let [dota, setDota] = useState<Boolean>(false)

  return (
    <>
      <nav style={{ padding: '20px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Home</Link>
          <Link to="/astra" style={{ textDecoration: 'none', color: '#333' }}>Astra</Link>
          <Link to="/redux" style={{ textDecoration: 'none', color: '#333' }}>Redux</Link>
          <Link to="/menu" style={{ textDecoration: 'none', color: '#333' }}>Menu</Link>
          <Link to="/mora" style={{ textDecoration: 'none', color: '#333' }}>Mora</Link>
          <Link to="/vigen" style={{ textDecoration: 'none', color: '#333' }}>Vigen</Link>
          <Link to="/zoomb" style={{ textDecoration: 'none', color: '#333' }}>Zoomb</Link>
        </div>
      </nav>
      {/* элемент модального окна */}
      <button onClick={() => setDota(true)}>Открыть</button>
      <Dialog open={dota} onClose={() => setDota(false)}>
        <div className='dial'>
          <Dialog.Panel className='popa'>
            <Dialog.Title>Наше окно</Dialog.Title>
            <div>Тут будет счастье</div>
            <button onClick={() => setDota(false)}>Закрыть</button>
          </Dialog.Panel>
        </div>
      </Dialog>

      <Roota />
    </>
  )
}

export default App
