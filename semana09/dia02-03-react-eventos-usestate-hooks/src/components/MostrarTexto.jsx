import { useState } from "react"

const MostrarTexto = () => {
    const [visible, setVisible] = useState(false)
    return (
        <div>
            <button onClick={()=> setVisible(!visible)}
                className="bg-amber-500 p-4 border-2 rounded-2xl">
                Mostrar / Ocultar
            </button>

            {visible && <p>Hola a todos </p>}
        </div>
    )
        
    
}

export default MostrarTexto