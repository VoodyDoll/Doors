import { useRef, type FormEvent } from 'react'

const Menu = () => {


    let handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
    }
    let moom = useRef(null)
    // useEffect(()=>{
    //     console.log('moomn')
    // })
    return (
        <>
        
            <form onSubmit={handleSubmit}>
                <input type="text" ref={moom} value='non' />
                <input type="text" />
                <button onClick={()=>moom.current.value=555}>Oll</button>
            </form>
        </>
    )
}

export default Menu