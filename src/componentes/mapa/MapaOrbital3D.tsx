import { useEffect, useRef, useState } from 'react'
import maplibregl, { type Map as MapaLibre } from 'maplibre-gl'
import { Compass, Layers3, LocateFixed } from 'lucide-react'
import mapaBolivia from '../../../RECURSOS/BOLIVIA-MAPA.png'
import { IndicadorCargaIEMB } from '../administracion/IndicadorCargaIEMB'
import type { EntidadTerritorial, TonoAtmosfera } from '../../tipos/modelosSistema'

interface Props {
  entidades: EntidadTerritorial[]
  entidadActiva: EntidadTerritorial | null
  tono: TonoAtmosfera
  alSeleccionar: (entidad: EntidadTerritorial) => void
  panelAbierto?: boolean
}

interface MarcadorMapa {
  id: string
  marcador: maplibregl.Marker
  elemento: HTMLButtonElement
}

const limitesMapaBolivia = {
  oeste: -69.65,
  este: -57.45,
  norte: -9.67,
  sur: -22.9,
}

export function MapaOrbital3D({ entidades, entidadActiva, tono, alSeleccionar, panelAbierto = false }: Props) {
  const contenedor = useRef<HTMLDivElement>(null)
  const mapa = useRef<MapaLibre | null>(null)
  const marcadores = useRef<MarcadorMapa[]>([])
  const callbackSeleccion = useRef(alSeleccionar)
  const entidadActivaRef = useRef(entidadActiva)
  const [disponibilidad, setDisponibilidad] = useState<'cargando' | 'externo' | 'local'>('cargando')
  const [vueloEnCurso, setVueloEnCurso] = useState(false)
  const [estiloListo, setEstiloListo] = useState(false)

  useEffect(() => { callbackSeleccion.current = alSeleccionar }, [alSeleccionar])
  useEffect(() => { entidadActivaRef.current = entidadActiva }, [entidadActiva])

  useEffect(() => {
    if (!contenedor.current || mapa.current) return
    const lienzoPrueba = document.createElement('canvas')
    if (!lienzoPrueba.getContext('webgl2') && !lienzoPrueba.getContext('webgl')) {
      setDisponibilidad('local')
      return
    }
    const estilosMapa = [
      'https://tiles.openfreemap.org/styles/liberty',
      'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
    ]
    let instancia: MapaLibre
    try {
      instancia = new maplibregl.Map({
        container: contenedor.current,
        style: estilosMapa[0],
        center: [-64.7, -17.5],
        zoom: 4.25,
        pitch: 48,
        bearing: -8,
        maxPitch: 62,
        maxTileCacheSize: 64,
        maxTileCacheZoomLevels: 3,
        fadeDuration: 0,
        canvasContextAttributes: { antialias: false, preserveDrawingBuffer: false },
        attributionControl: false,
      })
    } catch {
      setDisponibilidad('local')
      return
    }
    mapa.current = instancia
    instancia.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right')
    let descartado = false
    let estiloActual = 0
    let inicioMapaHecho = false
    let tiempoLimite: number
    const mostrarMapaLocal = () => {
      if (descartado || inicioMapaHecho) return
      marcadores.current.forEach(({ marcador }) => marcador.remove())
      marcadores.current = []
      if (mapa.current === instancia) mapa.current = null
      instancia.remove()
      setEstiloListo(false)
      setDisponibilidad('local')
    }
    const intentarEstiloAlternativo = () => {
      if (descartado) return
      window.clearTimeout(tiempoLimite)
      if (estiloActual === 0) {
        estiloActual = 1
        instancia.setStyle(estilosMapa[estiloActual])
        tiempoLimite = window.setTimeout(mostrarMapaLocal, 6000)
        return
      }
      mostrarMapaLocal()
    }
    tiempoLimite = window.setTimeout(intentarEstiloAlternativo, 5000)
    const alCargarMapa = () => {
      if (descartado || inicioMapaHecho) return
      inicioMapaHecho = true
      window.clearTimeout(tiempoLimite)
      setDisponibilidad('externo')
      setEstiloListo(true)
      instancia.resize()
      const activa = entidadActivaRef.current
      if (activa && tieneCoordenadas(activa)) {
        setVueloEnCurso(true)
        instancia.flyTo({
          center: [activa.longitud, activa.latitud],
          zoom: 14.5,
          pitch: 55,
          bearing: -18,
          duration: 1700,
          offset: panelAbierto ? [-175, 0] : [0, 0],
          essential: true,
        })
      }
    }
    instancia.on('style.load', alCargarMapa)
    instancia.on('load', alCargarMapa)
    instancia.on('moveend', () => setVueloEnCurso(false))
    instancia.on('error', () => {
      if (!inicioMapaHecho && estiloActual === 0) intentarEstiloAlternativo()
    })
    return () => {
      descartado = true
      window.clearTimeout(tiempoLimite)
      marcadores.current.forEach(({ marcador }) => marcador.remove())
      instancia.remove()
      mapa.current = null
    }
  // El mapa se crea una sola vez; sus datos actuales se mantienen mediante referencias.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const instancia = mapa.current
    if (!instancia || !estiloListo) return
    marcadores.current.forEach(({ marcador }) => marcador.remove())
    marcadores.current = entidades.filter(tieneCoordenadas).map((entidad, indice) => {
      const elemento = document.createElement('button')
      elemento.type = 'button'
      elemento.className = `marcador-mapa ${entidadActiva?.id === entidad.id ? 'marcador-activo' : ''}`
      elemento.setAttribute('aria-label', `Abrir ${entidad.nombre}`)
      elemento.innerHTML = `<span class="marcador-anillo"></span><span class="marcador-numero">${String(indice + 1).padStart(2, '0')}</span>`
      elemento.addEventListener('click', () => callbackSeleccion.current(entidad))
      const marcador = new maplibregl.Marker({ element: elemento, anchor: 'center' }).setLngLat([entidad.longitud, entidad.latitud]).addTo(instancia)
      return { id: entidad.id, marcador, elemento }
    })
    return () => {
      marcadores.current.forEach(({ marcador }) => marcador.remove())
      marcadores.current = []
    }
  }, [entidades, estiloListo])

  useEffect(() => {
    marcadores.current.forEach(({ id, elemento }) => {
      elemento.classList.toggle('marcador-activo', id === entidadActiva?.id)
    })
  }, [entidadActiva])

  useEffect(() => {
    if (!mapa.current || !entidadActiva || !tieneCoordenadas(entidadActiva)) return
    setVueloEnCurso(true)
    mapa.current.flyTo({
      center: [entidadActiva.longitud, entidadActiva.latitud],
      zoom: 14.5,
      pitch: 55,
      bearing: -18,
      duration: 1700,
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
      <div className="mapa-fallback" aria-label="Mapa local de referencia de Bolivia">
        <div className="mapa-fallback-lamina">
          <img src={mapaBolivia} alt="" />
          {entidades.filter(tieneCoordenadas).map((entidad, indice) => {
            const x = ((entidad.longitud - limitesMapaBolivia.oeste) / (limitesMapaBolivia.este - limitesMapaBolivia.oeste)) * 100
            const y = ((limitesMapaBolivia.norte - entidad.latitud) / (limitesMapaBolivia.norte - limitesMapaBolivia.sur)) * 100
            return <button
              key={entidad.id}
              type="button"
              className={`marcador-mapa marcador-local ${entidadActiva?.id === entidad.id ? 'marcador-activo' : ''}`}
              style={{ left: `${x}%`, top: `${y}%` }}
              aria-label={`Abrir ${entidad.nombre}`}
              onClick={() => callbackSeleccion.current(entidad)}
            ><span className="marcador-anillo" /><span className="marcador-numero">{String(indice + 1).padStart(2, '0')}</span></button>
          })}
        </div>
        <span>Bolivia · mapa de referencia</span>
      </div>
      <div className="mapa-lienzo" ref={contenedor} />
      <div className="mapa-velo" aria-hidden="true" />
      {disponibilidad === 'cargando' && <IndicadorCargaIEMB clase="indicador-cargando-mapa" />}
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
