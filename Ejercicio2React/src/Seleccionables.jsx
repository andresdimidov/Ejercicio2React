import { useEffect } from 'react'

function Seleccionables(){
     useEffect(() => {
        document.getElementById('mi-check').indeterminate = true;
        document.getElementById('mi-check2').indeterminate = true;
    }, [])
    return(
    <div className="selecciones">
        <div>
            <label> <input type="checkbox" /> not selected</label>
           <label> <input type="checkbox" defaultChecked /> selected</label>
          <label>  <input type="checkbox" id="mi-check" /> indeterminado</label>
            
        </div>
        <div>
         <label> <input type="checkbox" /> not selected</label>
           <label> <input type="checkbox" defaultChecked /> selected</label>
          <label>  <input type="checkbox" id="mi-check2" /> indeterminado</label>
        </div>
    </div>
    )
}

export default Seleccionables;