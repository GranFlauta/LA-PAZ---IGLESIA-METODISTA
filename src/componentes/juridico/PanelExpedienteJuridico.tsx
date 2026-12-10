import { useRef, useState } from 'react'
import { ArrowUpRight, BadgeCheck, Building2, ChevronRight, Clock3, FileText, FolderClosed, History, MapPinned, ShieldAlert, UsersRound } from 'lucide-react'
import { SelectorTerritorial } from '../administracion/SelectorTerritorial'
import { GestionRolesCrud } from '../administracion/GestionRolesCrud'
import { HistorialTrazabilidad } from './HistorialTrazabilidad'
import { SemaforoTareasMoodle } from './SemaforoTareasMoodle'
import type { DocumentoJuridico, EntidadTerritorial, EventoAuditoria, UsuarioDistrito } from '../../tipos/modelosSistema'

export type VistaPanel = 'expediente' | 'auditoria' | 'usuarios'

interface Props {
  distrito: string
  alCambiarDistrito: (distrito: string) => void
  entidades: EntidadTerritorial[]
  entidadActiva: EntidadTerritorial | null
  alSeleccionarEntidad: (entidad: EntidadTerritorial) => void
  documentos: DocumentoJuridico[]
  alAbrirDocumento: (documento: DocumentoJuridico) => void
  alSubirDocumento: (archivo: File, documento: DocumentoJuridico) => void
  rolEsJefe: boolean
  vista: VistaPanel
  alCambiarVista: (vista: VistaPanel) => void
  eventos: EventoAuditoria[]
  usuarios: UsuarioDistrito[]
  alGuardarUsuario: (usuario: UsuarioDistrito) => void
  alAlternarUsuario: (id: string) => void
  alEliminarUsuario: (usuario: UsuarioDistrito) => void
  mostrarPestanas?: boolean
}

const iconoAccion = { expediente: FileText, auditoria: History, usuarios: UsersRound }

export function PanelExpedienteJuridico(props: Props) {
  const inputArchivo = useRef<HTMLInputElement>(null)
  const [documentoCarga, setDocumentoCarga] = useState<DocumentoJuridico | null>(null)
  const entidad = props.entidadActiva
  const responsable = props.usuarios.find((usuario) => usuario.activo && (usuario.entidad === entidad?.nombre || usuario.distrito === entidad?.distritoEclesiastico))

  function alElegirArchivo(evento: React.ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0]
    if (archivo && documentoCarga) props.alSubirDocumento(archivo, documentoCarga)
    setDocumentoCarga(null)
    evento.target.value = ''
  }

  function pedirArchivo(documento: DocumentoJuridico) {
    setDocumentoCarga(documento)
    window.setTimeout(() => inputArchivo.current?.click(), 0)
  }

  return (
    <aside className="panel-derecho">
      {props.mostrarPestanas !== false && <div className="panel-pestanas">
        {(['expediente', 'auditoria', ...(props.rolEsJefe ? ['usuarios'] : [])] as VistaPanel[]).map((vista) => {
          const Icono = iconoAccion[vista]
          return <button key={vista} className={props.vista === vista ? 'pestana-activa' : ''} onClick={() => props.alCambiarVista(vista)}><Icono size={14} />{vista === 'expediente' ? 'Expediente' : vista === 'auditoria' ? 'Trazabilidad' : 'Administración'}{props.vista === vista && <i />}</button>
        })}
      </div>}
      {props.vista === 'expediente' ? (
        <>
          <div className="panel-ubicacion">
            <div className="ubicacion-icono"><Building2 size={18} /></div>
            <div className="ubicacion-titulo"><span className="etiqueta-seccion">PREDIO SELECCIONADO</span><h2>{entidad?.nombre ?? 'Selecciona un predio'}</h2><p><MapPinned size={12} />{entidad?.direccion ?? 'Explora el mapa para elegir una propiedad'}</p></div>
            <button className="boton-abrir-ficha" aria-label="Abrir ficha del predio" onClick={() => entidad && props.alAbrirDocumento(props.documentos[0])}><ArrowUpRight size={16} /></button>
          </div>
          <div className="panel-mini-datos"><span><i className="mini-punto-verde" /> EXPEDIENTE ACTIVO</span><span>{entidad?.distrito ?? 'La Paz'} · {entidad?.superficie ?? '—'}</span></div>
          <SelectorTerritorial distrito={props.distrito} alCambiarDistrito={props.alCambiarDistrito} entidades={props.entidades} entidadActiva={entidad} alSeleccionar={props.alSeleccionarEntidad} />
          <div className="panel-documentos">
            <div className="encabezado-documentos"><div><span className="etiqueta-seccion">MOODLE · SEGUIMIENTO</span><h3>Tareas documentales <span>{props.documentos.length.toString().padStart(2, '0')}</span></h3></div><button className="boton-icono" aria-label="Ver todas las tareas"><ChevronRight size={17} /></button></div>
            <div className="progreso-expediente"><span>Estado del expediente</span><strong>{props.documentos.filter((documento) => documento.estadoRevision === 'aprobado').length} de {props.documentos.length} aprobados</strong><i><em style={{ width: `${(props.documentos.filter((documento) => documento.estadoRevision === 'aprobado').length / Math.max(props.documentos.length, 1)) * 100}%` }} /></i></div>
            <SemaforoTareasMoodle documentos={props.documentos} alAbrirDocumento={props.alAbrirDocumento} alSubirDocumento={pedirArchivo} />
            <input ref={inputArchivo} type="file" accept="image/*,.pdf" className="entrada-archivo-oculta" onChange={alElegirArchivo} />
            <p className="nota-carga"><BadgeCheck size={12} /> Cada entrega conserva fecha, versión y responsable</p>
            <div className="carpetas-juridicas"><span><FolderClosed size={13} /> Categorías del expediente</span><div>{props.documentos.map((documento) => <button key={documento.id} onClick={() => props.alAbrirDocumento(documento)}>{documento.nombre}<ChevronRight size={12} /></button>)}</div></div>
            <div className="panel-asignacion"><span className="asignacion-icono"><Clock3 size={14} /></span><span><strong>Responsable distrital</strong><small>{responsable ? `${responsable.nombre} · ${responsable.distrito}` : 'Sin encargado asignado'}</small></span>{responsable && <span className="avatar-asignacion">{responsable.nombre.split(' ').map((parte) => parte[0]).slice(0, 2).join('')}</span>}</div>
          </div>
        </>
      ) : props.vista === 'auditoria' ? <HistorialTrazabilidad eventos={props.eventos} /> :
        <>{props.rolEsJefe ? <GestionRolesCrud usuarios={props.usuarios} entidades={props.entidades} alGuardar={props.alGuardarUsuario} alAlternar={props.alAlternarUsuario} alEliminar={props.alEliminarUsuario} /> : <div className="sin-permiso"><ShieldAlert size={20} />Gestión de usuarios disponible para administración nacional.</div>}</>}
    </aside>
  )
}
