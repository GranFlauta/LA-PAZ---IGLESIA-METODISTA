import React from 'react'
import ReactDOM from 'react-dom/client'
import 'maplibre-gl/dist/maplibre-gl.css'
import './estilos.css'
import { Aplicacion } from './aplicacion'

ReactDOM.createRoot(document.getElementById('raiz')!).render(
  <React.StrictMode>
    <Aplicacion />
  </React.StrictMode>,
)
