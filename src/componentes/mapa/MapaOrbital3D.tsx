import { useEffect, useRef, useState } from 'react'
import maplibregl, { type Map as MapaLibre } from 'maplibre-gl'
import { Compass, Layers3, LocateFixed } from 'lucide-react'
import mapaLaPaz from '../../../RECURSOS/LA-PAZ-MAPA.png'
import { MarcaAnimadaMetodista } from '../administracion/MarcaAnimadaMetodista'
import type { EntidadTerritorial, TonoAtmosfera } from '../../tipos/modelosSistema'

interface Props {
  entidades: EntidadTerritorial[]
  entidadActiva: EntidadTerritorial | null
  tono: TonoAtmosfera
  alSeleccionar: (entidad: EntidadTerritorial) => void
  panelAbierto?: boolean
}

export function MapaOrbital3D({ entidades, entidadActiva, tono, alSeleccionar, panelAbierto = false }: Props) {
  const contenedor = useRef<HTMLDivElement>(null)
  const mapa = useRef<MapaLibre | null>(null)
  const marcadores = useRef<maplibregl.Marker[]>([])
  const callbackSeleccion = useRef(alSeleccionar)
  const entidadesRef = useRef(entidades)
  const entidadActivaRef = useRef(entidadActiva)
  const [disponibilidad, setDisponibilidad] = useState<'cargando' | 'externo' | 'local'>('cargando')
  const [vueloEnCurso, setVueloEnCurso] = useState(false)

  useEffect(() => { callbackSeleccion.current = alSeleccionar }, [alSeleccionar])
  useEffect(() => { entidadesRef.current = entidades }, [entidades])
  useEffect(() => { entidadActivaRef.current = entidadActiva }, [entidadActiva])

  useEffect(() => {
    if (!contenedor.current || mapa.current) return
    const lienzoPrueba = document.createElement('canvas')
    if (!lienzoPrueba.getContext('webgl2') && !lienzoPrueba.getContext('webgl')) {
      setDisponibilidad('local')
      return
    }
    let instancia: MapaLibre
    try {
      instancia = new maplibregl.Map({
        container: contenedor.current,
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: [-64.7, -17.5],
        zoom: 4.25,
        pitch: 48,
        bearing: -8,
        maxPitch: 75,
        attributionControl: false,
      })
    } catch {
      setDisponibilidad('local')
      return
    }
    mapa.current = instancia
    instancia.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right')
    let tiempoLimite = window.setTimeout(() => {
      if (!instancia.isStyleLoaded() || !instancia.areTilesLoaded()) setDisponibilidad('local')
    }, 6000)
    instancia.on('load', () => {
      window.clearTimeout(tiempoLimite)
      setDisponibilidad('externo')
      tiempoLimite = window.setTimeout(() => {
        if (!instancia.areTilesLoaded()) setDisponibilidad('local')
      }, 6000)
      instancia.resize()
      marcadores.current.forEach((marcador) => marcador.remove())
      marcadores.current = entidadesRef.current.filter(tieneCoordenadas).map((entidad, indice) => {
        const elemento = document.createElement('button')
        elemento.type = 'button'
        elemento.className = `marcador-mapa ${entidadActivaRef.current?.id === entidad.id ? 'marcador-activo' : ''}`
        elemento.setAttribute('aria-label', `Abrir ${entidad.nombre}`)
        elemento.innerHTML = `<span class="marcador-anillo"></span><span class="marcador-numero">${String(indice + 1).padStart(2, '0')}</span>`
        elemento.addEventListener('click', () => callbackSeleccion.current(entidad))
        return new maplibregl.Marker({ element: elemento, anchor: 'center' })
          .setLngLat([entidad.longitud, entidad.latitud])
          .addTo(instancia)
      })
      instancia.on('idle', () => {
        window.clearTimeout(tiempoLimite)
        setDisponibilidad('externo')
      })
      const activa = entidadActivaRef.current
      if (activa && tieneCoordenadas(activa)) {
        setVueloEnCurso(true)
        instancia.flyTo({
          center: [activa.longitud, activa.latitud],
          zoom: 15.8,
          pitch: 62,
          bearing: -18,
          duration: 2600,
          offset: panelAbierto ? [-175, 0] : [0, 0],
          essential: true,
        })
      }
    })
    instancia.on('moveend', () => setVueloEnCurso(false))
    instancia.on('error', () => {
      if (!instancia.isStyleLoaded()) setDisponibilidad('local')
    })
    return () => {
      window.clearTimeout(tiempoLimite)
      marcadores.current.forEach((marcador) => marcador.remove())
      instancia.remove()
      mapa.current = null
    }
  // El mapa se crea una sola vez; sus datos actuales se mantienen mediante referencias.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const instancia = mapa.current
    if (!instancia || !instancia.isStyleLoaded()) return
    marcadores.current.forEach((marcador) => marcador.remove())
    marcadores.current = entidades.filter(tieneCoordenadas).map((entidad, indice) => {
      const elemento = document.createElement('button')
      elemento.type = 'button'
      elemento.className = `marcador-mapa ${entidadActiva?.id === entidad.id ? 'marcador-activo' : ''}`
      elemento.setAttribute('aria-label', `Abrir ${entidad.nombre}`)
      elemento.innerHTML = `<span class="marcador-anillo"></span><span class="marcador-numero">${String(indice + 1).padStart(2, '0')}</span>`
      elemento.addEventListener('click', () => callbackSeleccion.current(entidad))
      return new maplibregl.Marker({ element: elemento, anchor: 'center' }).setLngLat([entidad.longitud, entidad.latitud]).addTo(instancia)
    })
  }, [entidades, entidadActiva])

  useEffect(() => {
    if (!mapa.current || !entidadActiva || !tieneCoordenadas(entidadActiva)) return
    setVueloEnCurso(true)
    mapa.current.flyTo({
      center: [entidadActiva.longitud, entidadActiva.latitud],
      zoom: 15.8,
      pitch: 62,
      bearing: -18,
      duration: 2600,
      offset: panelAbierto ? [-175, 0] : [0, 0],
      essential: true,
    })
  }, [entidadActiva, panelAbierto])

  useEffect(() => {
    const contenedorMapa = contenedor.current
    if (!contenedorMapa) return
    contenedorMapa.dataset.tono = tono
  }, [tono])

  return (
    <div className={`mapa-capa mapa-${disponibilidad}`}>
      <div className="mapa-fallback" aria-label="Mapa local de referencia de La Paz"><img src={mapaLaPaz} alt="" /><span>La Paz · mapa provincial de referencia</span></div>
      <div className="mapa-lienzo" ref={contenedor} />
      <div className="mapa-velo" aria-hidden="true" />
      {disponibilidad === 'cargando' && <div className="indicador-cargando-mapa"><MarcaAnimadaMetodista clase="marca-carga-mapa" /><span>CARGANDO MAPA</span></div>}
      <div className="mapa-etiqueta-superior"><span className="punto-en-vivo" /> MAPA VECTORIAL <span>·</span> 3D TERRESTRE</div>
      <div className="mapa-brujula"><Compass size={17} /><span>N</span></div>
      <div className="mapa-acciones">
        <button aria-label="Centrar en Bolivia" onClick={() => mapa.current?.flyTo({ center: [-64.7, -17.5], zoom: 4.25, pitch: 48, bearing: -8, duration: 1600 })}><LocateFixed size={17} /></button>
        <button aria-label="Reencuadrar departamento de La Paz" onClick={() => mapa.current?.flyTo({ center: [-68.15, -16.55], zoom: 9.2, pitch: 55, duration: 1300 })}><Layers3 size={17} /></button>
      </div>
      {vueloEnCurso && entidadActiva && <button className="boton-omitir-vuelo" onClick={() => {
        if (entidadActiva && tieneCoordenadas(entidadActiva)) mapa.current?.jumpTo({ center: [entidadActiva.longitud, entidadActiva.latitud], zoom: 15.8, pitch: 62, bearing: -18 })
        setVueloEnCurso(false)
      }}>Omitir animación</button>}
      {disponibilidad === 'local' && <div className="aviso-mapa-local"><span /> Vista local de referencia · la lista y los expedientes siguen disponibles</div>}
      <div className="mapa-coordenadas">16°29′ S&nbsp;&nbsp; 68°08′ O <span>·</span> LA PAZ, BOLIVIA</div>
      <div className="mapa-atencion"><i /> Arrastra para orbitar <span>·</span> rueda para acercar</div>
    </div>
  )
}

function tieneCoordenadas(entidad: EntidadTerritorial): entidad is EntidadTerritorial & { latitud: number; longitud: number } {
  return typeof entidad.latitud === 'number' && typeof entidad.longitud === 'number'
}
