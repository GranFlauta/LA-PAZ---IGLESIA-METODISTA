import { AlertTriangle, ArrowUpRight, Clock3, FilePlus2, FileText } from 'lucide-react'
import { calcularEstadoEntrega, etiquetaEstadoEntrega, etiquetaEstadoRevision } from '../../datos/estadosDocumentales'
import type { DocumentoJuridico } from '../../tipos/modelosSistema'

interface Props {
  documentos: DocumentoJuridico[]
  alAbrirDocumento: (documento: DocumentoJuridico) => void
  alSubirDocumento: (documento: DocumentoJuridico) => void
}

export function SemaforoTareasMoodle({ documentos, alAbrirDocumento, alSubirDocumento }: Props) {
  return (
    <div className="lista-tareas">
      {documentos.map((documento) => {
        const estadoEntrega = calcularEstadoEntrega(documento)
        const claseEntrega = `estado-${estadoEntrega}`
        const Icono = documento.archivo ? FileText : estadoEntrega === 'vencido' ? AlertTriangle : Clock3
        return (
          <div key={documento.id} className={`tarea-documental ${claseEntrega} estado-revision-${documento.estadoRevision}`}>
            <span className="tarea-icono"><Icono size={17} /></span>
            <button className="tarea-contenido" onClick={() => alAbrirDocumento(documento)}>
              <span className="tarea-titulo">{documento.nombre}<ArrowUpRight size={13} /></span>
              <span className="tarea-meta">{etiquetaEstadoEntrega[estadoEntrega]}<i /> {etiquetaEstadoRevision[documento.estadoRevision]}<i /> {documento.version}</span>
            </button>
            {documento.archivo
              ? <button className="tarea-accion" onClick={() => alAbrirDocumento(documento)} aria-label={`Revisar ${documento.nombre}`}><FileText size={14} /> Revisar</button>
              : <button className="tarea-accion tarea-accion-cargar" onClick={() => alSubirDocumento(documento)} aria-label={`Subir ${documento.nombre}`}><FilePlus2 size={14} /> Subir</button>}
          </div>
        )
      })}
    </div>
  )
}
