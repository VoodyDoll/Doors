import React from 'react'
// import { createPortal } from 'react-dom'
import Menu from "./Menu";
import Horh from './Horh';

const Manipula = () => {

    return (
        <>
            <div>
                Manipula
                {/* {
                    createPortal(

                        <div>
                            <input type="text" value={125} />
                            <button>Ok</button>


                        </div>,
                        document.getElementById('loos')

                    )
                } */}
                <Menu></Menu>

                <Horh></Horh>

            </div>


        </>
    )
}

export default Manipula