import { useMemo, useState } from 'react'
import { ArrowUpRight, FilePlus2, FileText, Search } from 'lucide-react'
import { calcularEstadoEntrega, etiquetaEstadoEntrega, etiquetaEstadoRevision } from '../../datos/estadosDocumentales'
import { categoriasDocumentales } from '../../datos/expedientesJuridicos'
import type { DocumentoJuridico, EntidadTerritorial, RolUsuario } from '../../tipos/modelosSistema'

interface Props {
  documentos: DocumentoJuridico[]
  entidades: EntidadTerritorial[]
  rol: RolUsuario
  alAbrirDocumento: (documento: DocumentoJuridico) => void
  alSubirDocumento: (documento: DocumentoJuridico) => void
}

export function ExpedientesSistema({ documentos, entidades, rol, alAbrirDocumento, alSubirDocumento }: Props) {
  const [buscar, setBuscar] = useState('')
  const [categoria, setCategoria] = useState('')
  const [ciudad, setCiudad] = useState('')
  const porId = useMemo(() => new Map(entidades.map((entidad) => [entidad.id, entidad])), [entidades])
  const filas = documentos.filter((documento) => {
    const entidad = porId.get(documento.entidadId)
    const termino = `${documento.nombre} ${documento.responsable} ${entidad?.nombre ?? ''} ${entidad?.ciudad ?? ''}`.toLocaleLowerCase('es')
    return (!buscar || termino.includes(buscar.toLocaleLowerCase('es')))
      && (!categoria || documento.nombre === categoria)
      && (!ciudad || entidad?.ciudad === ciudad)
      && (rol === 'JEFE' || documento.responsable === 'Pepe' || entidad?.ciudad === 'El Alto')
  })

  return (
    <main className="pagina-sistema pagina-expedientes">
      <div className="titulo-pagina"><div><h1>Expedientes jurídicos</h1><p>Seis categorías por institución. El plazo de entrega y la revisión se muestran por separado.</p></div><span className="total-registros">{filas.length} registros</span></div>
      <div className="filtros-tabla-expedientes">
        <label><Search size={16} /><input value={buscar} onChange={(e) => setBuscar(e.target.value)} placeholder="Buscar institución, categoría o responsable" /></label>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}><option value="">Todas las categorías</option>{categoriasDocumentales.map((opcion) => <option key={opcion}>{opcion}</option>)}</select>
        <select value={ciudad} onChange={(e) => setCiudad(e.target.value)}><option value="">La Paz y El Alto</option><option>La Paz</option><option>El Alto</option></select>
      </div>
      <div className="tabla-expedientes-scroll"><table className="tabla-expedientes"><thead><tr><th>Institución</th><th>Categoría documental</th><th>Estado de entrega</th><th>Revisión</th><th>Plazo</th><th>Última subida</th><th>Responsable</th><th>Acción</th></tr></thead><tbody>
        {filas.map((documento) => {
          const entidad = porId.get(documento.entidadId)
          const estado = calcularEstadoEntrega(documento)
          return <tr key={documento.id}>
            <td><strong>{entidad?.nombre ?? 'Institución'}</strong><small>{entidad?.ciudad ?? 'La Paz'} · {entidad?.categoria}</small>{entidad?.verificarGrafia && <small className="etiqueta-ejemplo">Grafía por verificar</small>}</td>
            <td><span className="celda-documento"><FileText size={14} />{documento.nombre}</span></td>
            <td><span className={`estado-tabla estado-${estado}`}>{etiquetaEstadoEntrega[estado]}</span></td>
            <td><span className={`revision-tabla revision-${documento.estadoRevision}`}>{etiquetaEstadoRevision[documento.estadoRevision]}</span></td>
            <td>{documento.fechaLimite ? new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${documento.fechaLimite}T12:00:00-04:00`)) : 'Sin plazo'}</td>
            <td>{documento.fechaSubida ? new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(documento.fechaSubida)) : '—'}</td>
            <td>{documento.responsable}</td>
            <td>{documento.archivo ? <button className="boton-accion-fila" onClick={() => alAbrirDocumento(documento)}><ArrowUpRight size={14} /> Revisar</button> : <button className="boton-accion-fila boton-carga-fila" onClick={() => alSubirDocumento(documento)}><FilePlus2 size={14} /> Subir</button>}</td>
          </tr>
        })}
        {!filas.length && <tr><td colSpan={8} className="vacio-tabla">No hay documentos para estos filtros.</td></tr>}
      </tbody></table></div>
    </main>
  )
}
