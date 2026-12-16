import { useMemo } from 'react'
import { ArrowUpRight, FilePlus2, FileText } from 'lucide-react'
import { calcularEstadoEntrega, etiquetaEstadoEntrega, etiquetaEstadoRevision } from '../../datos/estadosDocumentales'
import type { DocumentoJuridico, EntidadTerritorial, RolUsuario } from '../../tipos/modelosSistema'

interface Props {
  documentos: DocumentoJuridico[]
  entidades: EntidadTerritorial[]
  rol: RolUsuario
  alAbrirDocumento: (documento: DocumentoJuridico) => void
  alSubirDocumento: (documento: DocumentoJuridico) => void
}

export function ExpedientesSistema({ documentos, entidades, rol, alAbrirDocumento, alSubirDocumento }: Props) {
  const porId = useMemo(() => new Map(entidades.map((entidad) => [entidad.id, entidad])), [entidades])
  const filas = documentos.filter((documento) => {
    const entidad = porId.get(documento.entidadId)
    return rol === 'JEFE' || documento.responsable === 'Pepe' || entidad?.ciudad === 'El Alto'
  })

  return (
    <main className="pagina-sistema pagina-expedientes">
      <div className="titulo-pagina"><div><h1>Expedientes jurídicos</h1><p>Seis categorías por institución. El plazo de entrega y la revisión se muestran por separado.</p></div><span className="total-registros">{filas.length} registros</span></div>
      <div className="tabla-expedientes-scroll"><table className="tabla-expedientes"><thead><tr><th>Institución</th><th>Categoría documental</th><th>Estado de entrega</th><th>Revisión</th><th>Plazo</th><th>Última subida</th><th>Responsable</th><th>Acción</th></tr></thead><tbody>
        {filas.map((documento) => {
          const entidad = porId.get(documento.entidadId)
          const estado = calcularEstadoEntrega(documento)
          return <tr key={documento.id}>
            <td data-etiqueta="INSTITUCIÓN"><strong>{entidad?.nombre ?? 'Institución'}</strong><small>{entidad?.ciudad ?? 'La Paz'} · {entidad?.categoria}</small>{entidad?.verificarGrafia && <small className="etiqueta-ejemplo">Grafía por verificar</small>}</td>
            <td data-etiqueta="DOCUMENTO"><span className="celda-documento"><FileText size={14} />{documento.nombre}</span></td>
            <td data-etiqueta="ENTREGA" className={`celda-estado-entrega entrega-${estado}`}><span>{etiquetaEstadoEntrega[estado]}</span></td>
            <td data-etiqueta="REVISIÓN" className={`celda-estado-revision revision-${documento.estadoRevision}`}><span>{etiquetaEstadoRevision[documento.estadoRevision]}</span></td>
            <td data-etiqueta="PLAZO">{documento.fechaLimite ? new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${documento.fechaLimite}T12:00:00-04:00`)) : 'Sin plazo'}</td>
            <td data-etiqueta="ÚLTIMA SUBIDA">{documento.fechaSubida ? new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(documento.fechaSubida)) : '—'}</td>
            <td data-etiqueta="RESPONSABLE">{documento.responsable}</td>
            <td data-etiqueta="ACCIÓN">{documento.archivo ? <button className="boton-accion-fila" onClick={() => alAbrirDocumento(documento)}><ArrowUpRight size={14} /> Revisar</button> : <button className="boton-accion-fila boton-carga-fila" onClick={() => alSubirDocumento(documento)}><FilePlus2 size={14} /> Subir</button>}</td>
          </tr>
        })}
        {!filas.length && <tr><td colSpan={8} className="vacio-tabla">No hay documentos para estos filtros.</td></tr>}
      </tbody></table></div>
    </main>
  )
}
