import foto from './assets/Foto.png'   // cambia por el nombre de tu imagen

function Tarjeta() {
    return (
        <div className="tarjeta">
            <div className="linea" style={{ width: '100%', marginBottom: '14px' }}></div>

            <div className="contenido">
                <img src={foto} alt="foto" className="imagen" />

                <div className="lineas">
                    <div className="linea" style={{ width: '90%' }}></div>
                    <div className="linea" style={{ width: '65%' }}></div>
                    <div className="linea" style={{ width: '95%' }}></div>
                    <div className="linea" style={{ width: '75%' }}></div>
                </div>
            </div>
        </div>
    )
}

export default Tarjeta