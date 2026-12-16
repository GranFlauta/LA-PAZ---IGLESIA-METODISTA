import { useMemo, useState } from 'react'
import { ArrowRight, Bell, Building2, CalendarDays, CheckCircle2, Clock3, FileSearch, FileText, MapPin, UploadCloud, UsersRound } from 'lucide-react'
import { calcularEstadoEntrega, etiquetaEstadoEntrega, etiquetaEstadoRevision } from '../../datos/estadosDocumentales'
import { buscarDocumentos, buscarEntidades } from '../../datos/filtrosSistema'
import type { FiltrosSistema } from '../../datos/filtrosSistema'
import { categoriasDocumentales } from '../../datos/expedientesJuridicos'
import type { DocumentoJuridico, EntidadTerritorial, RolUsuario } from '../../tipos/modelosSistema'

interface Props {
  rol: RolUsuario
  nombre: string
  entidades: EntidadTerritorial[]
  documentos: DocumentoJuridico[]
  consulta: string
  filtros: FiltrosSistema
  alAbrirEntidad: (entidad: EntidadTerritorial) => void
  alAbrirDocumento: (documento: DocumentoJuridico) => void
  alNavegar: (destino: 'territorio' | 'expedientes' | 'trazabilidad' | 'usuarios' | 'informes' | 'estadisticas' | 'perfil') => void
  alSubirDocumento: (documento: DocumentoJuridico) => void
}

type FiltroEstado = 'todos' | 'vencido' | 'proximo' | 'revision' | 'completo'

function mostrarFecha(fecha: string | null) {
  if (!fecha) return 'Sin plazo'
  return new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'short' }).format(new Date(`${fecha.slice(0, 10)}T12:00:00-04:00`))
}

export function InicioSistema({ rol, nombre, entidades, documentos, consulta, filtros, alAbrirEntidad, alAbrirDocumento, alNavegar, alSubirDocumento }: Props) {
  const [estadoActivo, setEstadoActivo] = useState<FiltroEstado>('todos')
  const esJefe = rol === 'JEFE'
  const entidadesPorId = useMemo(() => new Map(entidades.map((entidad) => [entidad.id, entidad])), [entidades])
  const documentosPorFiltro = useMemo(() => buscarDocumentos(documentos, entidadesPorId, filtros, consulta), [documentos, entidadesPorId, filtros, consulta])
  const documentosVisibles = documentosPorFiltro.filter((documento) => {
    const estadoEntrega = calcularEstadoEntrega(documento)
    return estadoActivo === 'todos'
      || estadoActivo === 'vencido' && estadoEntrega === 'vencido'
      || estadoActivo === 'proximo' && estadoEntrega === 'proximo'
      || estadoActivo === 'revision' && ['revision', 'observado'].includes(documento.estadoRevision)
      || estadoActivo === 'completo' && documento.estadoRevision === 'aprobado'
  })

  const tareasUsuario = documentosVisibles
    .filter((documento) => esJefe || documento.responsable === nombre || (nombre === 'Pepe' && entidadesPorId.get(documento.entidadId)?.ciudad === 'El Alto'))
    .sort((a, b) => {
      const orden = { vencido: 0, proximo: 1, 'a-tiempo': 2, 'sin-plazo': 3 }
      return orden[calcularEstadoEntrega(a)] - orden[calcularEstadoEntrega(b)]
    })

  const entregasVencidas = documentosPorFiltro.filter((documento) => calcularEstadoEntrega(documento) === 'vencido')
  const proximas = documentosPorFiltro.filter((documento) => calcularEstadoEntrega(documento) === 'proximo')
  const enRevision = documentosPorFiltro.filter((documento) => ['revision', 'observado'].includes(documento.estadoRevision))
  const entidadesFiltradas = buscarEntidades(entidades, documentos, filtros, consulta)
  const institucionesCompletas = entidadesFiltradas.filter((entidad) => {
    const expediente = documentos.filter((documento) => documento.entidadId === entidad.id)
    return expediente.length === categoriasDocumentales.length && expediente.every((documento) => documento.estadoRevision === 'aprobado')
  }).length
  return (
    <main className="inicio-sistema">
      <div className="inicio-cabecera">
        <div><h1>{esJefe ? `Buenos días ${nombre.split(' ')[0]}` : 'Tus entregas, en orden'}</h1><p>{esJefe ? 'Revisa lo urgente y quién debe resolverlo.' : 'Estas son tus instituciones y las próximas acciones asignadas.'}</p></div>
        <span className="inicio-fecha"><CalendarDays size={15} />{new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}</span>
      </div>

      {esJefe ? <nav className="accesos-gestion" aria-label="Accesos de gestión">
        <button className="acceso-gestion-territorio" onClick={() => alNavegar('territorio')}><MapPin /><span>Territorio</span></button>
        <button className="acceso-gestion-expedientes" onClick={() => alNavegar('expedientes')}><FileSearch /><span>Expedientes</span></button>
        <button className="acceso-gestion-trazabilidad" onClick={() => alNavegar('trazabilidad')}><FileText /><span>Trazabilidad</span></button>
        <button className="acceso-gestion-usuarios" onClick={() => alNavegar('usuarios')}><UsersRound /><span>Usuarios</span></button>
        <button className="acceso-gestion-informes" onClick={() => alNavegar('informes')}><CalendarDays /><span>Informes</span></button>
        <button className="acceso-gestion-estadisticas" onClick={() => alNavegar('estadisticas')}><Building2 /><span>Estadísticas</span></button>
      </nav> : <div className="acciones-inicio">
        <button className="accion-inicio-principal" onClick={() => alNavegar('territorio')}><MapPin size={17} /> Explorar territorio <ArrowRight size={15} /></button>
        <button className="accion-inicio-secundaria" onClick={() => alNavegar('expedientes')}><FileSearch size={16} /> Ver expedientes</button>
        <button className="accion-inicio-secundaria accion-subir-rapido" onClick={() => {
          const tarea = tareasUsuario.find((documento) => !documento.archivo)
          if (tarea) alSubirDocumento(tarea)
        }}><UploadCloud size={16} /> Subir documento</button>
      </div>}

      {esJefe ? <section className="indicadores-resumen" aria-label="Indicadores de expedientes">
        <button className={`indicador-resumen indicador-rojo ${estadoActivo === 'vencido' ? 'indicador-seleccionado' : ''}`} onClick={() => setEstadoActivo(estadoActivo === 'vencido' ? 'todos' : 'vencido')}><span><Clock3 size={17} /></span><strong>{entregasVencidas.length}</strong><small>Entregas vencidas</small></button>
        <button className={`indicador-resumen indicador-ambar ${estadoActivo === 'proximo' ? 'indicador-seleccionado' : ''}`} onClick={() => setEstadoActivo(estadoActivo === 'proximo' ? 'todos' : 'proximo')}><span><CalendarDays size={17} /></span><strong>{proximas.length}</strong><small>Próximas a vencer</small></button>
        <button className={`indicador-resumen indicador-azul ${estadoActivo === 'revision' ? 'indicador-seleccionado' : ''}`} onClick={() => setEstadoActivo(estadoActivo === 'revision' ? 'todos' : 'revision')}><span><FileText size={17} /></span><strong>{enRevision.length}</strong><small>Pendientes de revisión</small></button>
        <button className={`indicador-resumen indicador-verde ${estadoActivo === 'completo' ? 'indicador-seleccionado' : ''}`} onClick={() => setEstadoActivo(estadoActivo === 'completo' ? 'todos' : 'completo')}><span><CheckCircle2 size={17} /></span><strong>{institucionesCompletas}</strong><small>Expedientes completos</small></button>
      </section> : <section className="resumen-encargado">
        <div><strong>{tareasUsuario.filter((documento) => !documento.archivo).length}</strong><span>Entregas por completar</span></div>
        <div><strong>{tareasUsuario.filter((documento) => documento.estadoRevision === 'observado').length}</strong><span>Observaciones recibidas</span></div>
        <div><strong>{new Set(tareasUsuario.map((documento) => documento.entidadId)).size}</strong><span>Instituciones asignadas</span></div>
      </section>}

      <div className={`inicio-contenido ${esJefe ? 'inicio-contenido-jefe' : ''}`}>
        <section className="tabla-pendientes">
          <div className="tabla-pendientes-cabecera"><div><h2>{esJefe ? 'Pendientes que requieren atención' : 'Lo que te toca entregar'}</h2><p>{esJefe ? 'Responsables y plazos de las instituciones asignadas.' : 'Ordenado por fecha límite y estado de revisión.'}</p></div><button onClick={() => alNavegar('expedientes')}>Ver todo <ArrowRight size={14} /></button></div>
          <div className="tabla-inicio-scroll"><table><thead><tr><th>Institución</th><th>Categoría documental</th><th>Encargado</th><th>Plazo</th><th>Entrega</th><th>Revisión</th><th /></tr></thead><tbody>
            {tareasUsuario.slice(0, 8).map((documento) => {
              const entidad = entidadesPorId.get(documento.entidadId)
              const estadoEntrega = calcularEstadoEntrega(documento)
              return <tr key={documento.id} onClick={() => alAbrirDocumento(documento)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && alAbrirDocumento(documento)}>
                <td data-etiqueta="INSTITUCIÓN"><strong>{entidad?.nombre ?? 'Institución sin nombre'}</strong><small><MapPin size={11} />{entidad?.ciudad ?? 'La Paz'}{entidad?.verificarGrafia ? ' · Verificar grafía' : ''}</small></td>
                <td data-etiqueta="DOCUMENTO">{documento.nombre}{documento.esEjemplo && <small className="etiqueta-ejemplo">Ejemplo precargado</small>}</td>
                <td data-etiqueta="ENCARGADO"><span className="responsable-fila"><i>{documento.responsable.slice(0, 1)}</i>{documento.responsable}</span></td>
                <td data-etiqueta="PLAZO">{mostrarFecha(documento.fechaLimite)}</td>
                <td data-etiqueta="ENTREGA" className={`celda-estado-entrega entrega-${estadoEntrega}`}><span>{etiquetaEstadoEntrega[estadoEntrega]}</span></td>
                <td data-etiqueta="REVISIÓN" className={`celda-estado-revision revision-${documento.estadoRevision}`}><span>{etiquetaEstadoRevision[documento.estadoRevision]}</span></td>
                <td data-etiqueta="ACCIÓN"><button className="accion-fila-tabla" onClick={(e) => { e.stopPropagation(); documento.archivo ? alAbrirDocumento(documento) : alSubirDocumento(documento) }} aria-label={documento.archivo ? `Revisar ${documento.nombre}` : `Subir ${documento.nombre}`}>{documento.archivo ? <ArrowRight size={15} /> : <UploadCloud size={15} />}</button></td>
              </tr>
            })}
            {tareasUsuario.length === 0 && <tr><td colSpan={7} className="vacio-tabla">No hay expedientes para los criterios seleccionados.</td></tr>}
          </tbody></table></div>
        </section>
        {!esJefe && <aside className="inicio-atajos">
          <h2>Tus instituciones</h2>
          {[...new Set(tareasUsuario.map((documento) => documento.entidadId))].slice(0, 4).map((id) => {
            const entidad = entidadesPorId.get(id)
            return entidad ? <button key={id} onClick={() => alAbrirEntidad(entidad)}><span className="atajo-icono"><Building2 size={16} /></span><span><strong>{entidad.nombre}</strong><small>{entidad.ciudad} · {entidad.categoria}</small></span><ArrowRight size={14} /></button> : null
          })}
          <div className="aviso-inicio"><Bell size={15} /><span><strong>Revisa las observaciones</strong><small>Las correcciones y respuestas quedan en el historial.</small></span></div>
        </aside>}
      </div>
    </main>
  )
}
