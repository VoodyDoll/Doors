import React,{type FormEvent} from 'react'

const Menu = () => {


let handleSubmit=(e: FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
}
  return (
    <>
    <form onSubmit={handleSubmit}>
    <input type="text" />
    <input type="text" />
    <button>Oll</button>
    </form>
    
    </>
  )
}

export default Menu