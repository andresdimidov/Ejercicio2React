import { useState } from 'react'

function Reproductor() {
    const [volumen, setVolumen] = useState(50)
    const [progreso, setProgreso] = useState(0)


    return (
        <div className="reproductor">
             <div className="fila-superior">
             <button>⏹</button>
            <input
                type="range"
                className="barra-progreso"
                min="0"
                max="100"
                value={volumen}
                onChange={(e) => setVolumen(e.target.value)}
            />
             <button>🔊</button>
            </div>
            <div className="controles">
                <input
                    type="range"
                    className="barra-volumen"
                    min="0"
                    max="100"
                    value={progreso}
                    onChange={(e) => setProgreso(e.target.value)}
                />
                <button>⏪</button>
                <button>▶</button>
                <button>⏩</button>
                <span>🔊</span>
            </div>
        </div>
    )
}

export default Reproductor