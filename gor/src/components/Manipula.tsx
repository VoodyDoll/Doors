import React from 'react'
import { createPortal } from 'react-dom'
import Menu from "./Menu";
const Manipula = () => {

    return (
        <>
            <div>
                Manipula
                {
                    createPortal(
                        <b style={{ zIndex: 1000 }}>555</b>,
                        document.body
                    )
                }
                <Menu></Menu>

            </div>


        </>
    )
}

export default Manipula