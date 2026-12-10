import { MapPin, Search } from 'lucide-react'
import { distritosLaPaz } from '../../datos/territoriosBolivia'
import type { EntidadTerritorial } from '../../tipos/modelosSistema'

interface Props {
  distrito: string
  alCambiarDistrito: (distrito: string) => void
  entidades: EntidadTerritorial[]
  entidadActiva: EntidadTerritorial | null
  alSeleccionar: (entidad: EntidadTerritorial) => void
}

export function SelectorTerritorial({ distrito, alCambiarDistrito, entidades, entidadActiva, alSeleccionar }: Props) {
  return (
    <section className="selector-territorial">
      <div className="selector-encabezado">
        <div><span className="etiqueta-seccion">DIRECTORIO · LA PAZ</span><h2>Instituciones <span>· {entidades.length}</span></h2></div>
        <span className="contador-entidades"><MapPin size={13} /> {entidades.filter((entidad) => entidad.latitud !== undefined && entidad.longitud !== undefined).length} en mapa</span>
      </div>
      <label className="buscador-distritos">
        <Search size={15} />
        <select value={distrito} onChange={(evento) => alCambiarDistrito(evento.target.value)} aria-label="Filtrar por distrito eclesiástico">
          {distritosLaPaz.map((opcion) => <option key={opcion}>{opcion}</option>)}
        </select>
      </label>
      <div className="lista-entidades">
        {entidades.map((entidad) => (
          <button key={entidad.id} className={`fila-entidad ${entidadActiva?.id === entidad.id ? 'activa' : ''}`} onClick={() => alSeleccionar(entidad)}>
            <span className="punto-entidad"><MapPin size={14} /></span>
            <span className="entidad-textos"><strong>{entidad.nombre}</strong><small>{entidad.ciudad} <span>·</span> {entidad.distritoEclesiastico ?? 'Distrito pendiente'} <span>·</span> {entidad.categoria}</small></span>
            <span className="indicador-fila" />
          </button>
        ))}
        {entidades.length === 0 && <p className="sin-resultados">No hay predios registrados en este filtro.</p>}
      </div>
    </section>
  )
}
