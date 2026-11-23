import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Encabezado from './Encabezado'
import Tarjeta from './Tarjeta'
import Reproductor from './Reproductor'
import Seleccionables from './Seleccionables'
import Busqueda from './Busqueda'
import Avatares from './Avatares'
import Navegacion from './Navegacion'


function App() {

  return (
    <div className='centerado'>
      <Encabezado />
      <Tarjeta />
      <Reproductor />
      <Seleccionables />
      <Busqueda />
      <Avatares />
      <Navegacion />
    </div>
  );
}

export default App;
