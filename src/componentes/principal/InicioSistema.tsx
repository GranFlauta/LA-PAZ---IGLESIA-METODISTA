import { useMemo, useState } from 'react'
import { ArrowRight, Bell, Building2, CalendarDays, CheckCircle2, ChevronDown, Clock3, FileSearch, FileText, MapPin, Search, SlidersHorizontal, UploadCloud, UsersRound, X } from 'lucide-react'
import { calcularEstadoEntrega, etiquetaEstadoEntrega, etiquetaEstadoRevision } from '../../datos/estadosDocumentales'
import { categoriasDocumentales } from '../../datos/expedientesJuridicos'
import type { DocumentoJuridico, EntidadTerritorial, RolUsuario, UsuarioDistrito } from '../../tipos/modelosSistema'

interface Props {
  rol: RolUsuario
  nombre: string
  entidades: EntidadTerritorial[]
  documentos: DocumentoJuridico[]
  usuarios: UsuarioDistrito[]
  alAbrirEntidad: (entidad: EntidadTerritorial) => void
  alAbrirDocumento: (documento: DocumentoJuridico) => void
  alNavegar: (destino: 'territorio' | 'expedientes' | 'trazabilidad' | 'usuarios' | 'informes' | 'estadisticas' | 'perfil') => void
  alSubirDocumento: (documento: DocumentoJuridico) => void
}

type FiltroEstado = 'todos' | 'vencido' | 'proximo' | 'revision' | 'completo'
type Filtros = { desde: string; hasta: string; responsable: string; categoria: string; ciudad: string; distrito: string }

const filtrosVacios: Filtros = { desde: '', hasta: '', responsable: '', categoria: '', ciudad: '', distrito: '' }

function mostrarFecha(fecha: string | null) {
  if (!fecha) return 'Sin plazo'
  return new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'short' }).format(new Date(`${fecha.slice(0, 10)}T12:00:00-04:00`))
}

export function InicioSistema({ rol, nombre, entidades, documentos, usuarios, alAbrirEntidad, alAbrirDocumento, alNavegar, alSubirDocumento }: Props) {
  const [busqueda, setBusqueda] = useState('')
  const [mostrarFiltros, setMostrarFiltros] = useState(false)
  const [filtros, setFiltros] = useState<Filtros>(filtrosVacios)
  const [estadoActivo, setEstadoActivo] = useState<FiltroEstado>('todos')
  const esJefe = rol === 'JEFE'
  const entidadesPorId = useMemo(() => new Map(entidades.map((entidad) => [entidad.id, entidad])), [entidades])
  const documentosVisibles = useMemo(() => {
    const texto = busqueda.trim().toLocaleLowerCase('es')
    return documentos.filter((documento) => {
      const entidad = entidadesPorId.get(documento.entidadId)
      const coincideTexto = !texto || `${entidad?.nombre ?? ''} ${entidad?.ciudad ?? ''} ${documento.nombre} ${documento.responsable}`.toLocaleLowerCase('es').includes(texto)
      const estadoEntrega = calcularEstadoEntrega(documento)
      const coincideEstado = estadoActivo === 'todos'
        || estadoActivo === 'vencido' && estadoEntrega === 'vencido'
        || estadoActivo === 'proximo' && estadoEntrega === 'proximo'
        || estadoActivo === 'revision' && ['revision', 'observado'].includes(documento.estadoRevision)
        || estadoActivo === 'completo' && documento.estadoRevision === 'aprobado'
      const fechaSubida = documento.fechaSubida?.slice(0, 10) ?? ''
      const fechaEntrega = documento.fechaLimite ?? ''
      return coincideTexto
        && coincideEstado
        && (!filtros.desde || (fechaSubida || fechaEntrega) >= filtros.desde)
        && (!filtros.hasta || (fechaSubida || fechaEntrega) <= filtros.hasta)
        && (!filtros.responsable || documento.responsable === filtros.responsable)
        && (!filtros.categoria || documento.nombre === filtros.categoria)
        && (!filtros.ciudad || entidad?.ciudad === filtros.ciudad)
        && (!filtros.distrito || entidad?.distritoEclesiastico === filtros.distrito)
    })
  }, [busqueda, documentos, entidadesPorId, estadoActivo, filtros])

  const tareasUsuario = documentosVisibles
    .filter((documento) => esJefe || documento.responsable === nombre || (nombre === 'Pepe' && entidadesPorId.get(documento.entidadId)?.ciudad === 'El Alto'))
    .sort((a, b) => {
      const orden = { vencido: 0, proximo: 1, 'a-tiempo': 2, 'sin-plazo': 3 }
      return orden[calcularEstadoEntrega(a)] - orden[calcularEstadoEntrega(b)]
    })

  const entregasVencidas = documentos.filter((documento) => calcularEstadoEntrega(documento) === 'vencido')
  const proximas = documentos.filter((documento) => calcularEstadoEntrega(documento) === 'proximo')
  const enRevision = documentos.filter((documento) => ['revision', 'observado'].includes(documento.estadoRevision))
  const institucionesCompletas = entidades.filter((entidad) => {
    const expediente = documentos.filter((documento) => documento.entidadId === entidad.id)
    return expediente.length === categoriasDocumentales.length && expediente.every((documento) => documento.estadoRevision === 'aprobado')
  }).length
  const resultadosBusqueda = busqueda.trim()
    ? entidades.filter((entidad) => `${entidad.nombre} ${entidad.ciudad} ${entidad.categoria} ${entidad.distritoEclesiastico ?? ''}`.toLocaleLowerCase('es').includes(busqueda.toLocaleLowerCase('es'))).slice(0, 5)
    : []
  const filtrosActivos = Object.entries(filtros).filter(([, valor]) => Boolean(valor))

  function limpiarFiltros() {
    setFiltros(filtrosVacios)
    setEstadoActivo('todos')
    setBusqueda('')
  }

  return (
    <main className="inicio-sistema">
      <div className="inicio-cabecera">
        <div><h1>{esJefe ? `Buenos días, ${nombre.split(' ')[0]}` : 'Tus entregas, en orden'}</h1><p>{esJefe ? 'Revisa lo urgente y quién debe resolverlo.' : 'Estas son tus instituciones y las próximas acciones asignadas.'}</p></div>
        <span className="inicio-fecha"><CalendarDays size={15} />{new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}</span>
      </div>

      <div className="buscador-principal">
        <Search size={20} />
        <input value={busqueda} onChange={(evento) => setBusqueda(evento.target.value)} placeholder="Buscar institución, documento o encargado" aria-label="Buscar institución, documento o encargado" />
        {busqueda && <button aria-label="Borrar búsqueda" onClick={() => setBusqueda('')}><X size={15} /></button>}
        <button className={`boton-filtros ${mostrarFiltros ? 'filtros-abiertos' : ''}`} onClick={() => setMostrarFiltros((actual) => !actual)}><SlidersHorizontal size={15} /> Filtros <ChevronDown size={14} /></button>
        {resultadosBusqueda.length > 0 && <div className="resultados-busqueda">{resultadosBusqueda.map((entidad) => <button key={entidad.id} onClick={() => alAbrirEntidad(entidad)}><Building2 size={16} /><span><strong>{entidad.nombre}</strong><small>{entidad.ciudad} · {entidad.categoria}{entidad.verificarGrafia ? ' · Grafía por verificar' : ''}</small></span><ArrowRight size={15} /></button>)}</div>}
      </div>

      {mostrarFiltros && <section className="filtros-avanzados" aria-label="Filtros de expedientes">
        <label>Desde<input type="date" value={filtros.desde} onChange={(e) => setFiltros({ ...filtros, desde: e.target.value })} /></label>
        <label>Hasta<input type="date" value={filtros.hasta} onChange={(e) => setFiltros({ ...filtros, hasta: e.target.value })} /></label>
        <label>Responsable<select value={filtros.responsable} onChange={(e) => setFiltros({ ...filtros, responsable: e.target.value })}><option value="">Todos</option>{usuarios.map((usuario) => <option key={usuario.id} value={usuario.nombre}>{usuario.nombre}</option>)}</select></label>
        <label>Tipo documental<select value={filtros.categoria} onChange={(e) => setFiltros({ ...filtros, categoria: e.target.value })}><option value="">Todas las categorías</option>{categoriasDocumentales.map((categoria) => <option key={categoria}>{categoria}</option>)}</select></label>
        <label>Ciudad<select value={filtros.ciudad} onChange={(e) => setFiltros({ ...filtros, ciudad: e.target.value })}><option value="">Todas</option><option>La Paz</option><option>El Alto</option></select></label>
        <label>Distrito eclesiástico<select value={filtros.distrito} onChange={(e) => setFiltros({ ...filtros, distrito: e.target.value })}><option value="">Todos</option>{Array.from(new Set(entidades.map((entidad) => entidad.distritoEclesiastico).filter((valor): valor is string => Boolean(valor)))).map((distrito) => <option key={distrito}>{distrito}</option>)}</select></label>
      </section>}
      {(filtrosActivos.length > 0 || estadoActivo !== 'todos') && <div className="filtros-aplicados"><span>Filtros activos</span>{estadoActivo !== 'todos' && <button onClick={() => setEstadoActivo('todos')}>{estadoActivo} <X size={12} /></button>}{filtrosActivos.map(([clave, valor]) => <button key={clave} onClick={() => setFiltros({ ...filtros, [clave]: '' })}>{valor} <X size={12} /></button>)}<button className="limpiar-filtros" onClick={limpiarFiltros}>Limpiar todo</button></div>}

      <div className="acciones-inicio">
        <button className="accion-inicio-principal" onClick={() => alNavegar('territorio')}><MapPin size={17} /> Explorar territorio <ArrowRight size={15} /></button>
        <button className="accion-inicio-secundaria" onClick={() => alNavegar('expedientes')}><FileSearch size={16} /> Ver expedientes</button>
        {!esJefe && <button className="accion-inicio-secundaria accion-subir-rapido" onClick={() => {
          const tarea = tareasUsuario.find((documento) => !documento.archivo)
          if (tarea) alSubirDocumento(tarea)
        }}><UploadCloud size={16} /> Subir documento</button>}
      </div>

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

      <div className="inicio-contenido">
        <section className="tabla-pendientes">
          <div className="tabla-pendientes-cabecera"><div><h2>{esJefe ? 'Pendientes que requieren atención' : 'Lo que te toca entregar'}</h2><p>{esJefe ? 'Responsables y plazos de las instituciones asignadas.' : 'Ordenado por fecha límite y estado de revisión.'}</p></div><button onClick={() => alNavegar('expedientes')}>Ver todo <ArrowRight size={14} /></button></div>
          <div className="tabla-inicio-scroll"><table><thead><tr><th>Institución</th><th>Categoría documental</th><th>Encargado</th><th>Plazo</th><th>Estado</th><th /></tr></thead><tbody>
            {tareasUsuario.slice(0, 8).map((documento) => {
              const entidad = entidadesPorId.get(documento.entidadId)
              const estadoEntrega = calcularEstadoEntrega(documento)
              return <tr key={documento.id} onClick={() => alAbrirDocumento(documento)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && alAbrirDocumento(documento)}>
                <td><strong>{entidad?.nombre ?? 'Institución sin nombre'}</strong><small><MapPin size={11} />{entidad?.ciudad ?? 'La Paz'}{entidad?.verificarGrafia ? ' · Verificar grafía' : ''}</small></td>
                <td>{documento.nombre}{documento.esEjemplo && <small className="etiqueta-ejemplo">Ejemplo precargado</small>}</td>
                <td><span className="responsable-fila"><i>{documento.responsable.slice(0, 1)}</i>{documento.responsable}</span></td>
                <td>{mostrarFecha(documento.fechaLimite)}</td>
                <td><span className={`estado-tabla estado-${estadoEntrega}`}>{etiquetaEstadoEntrega[estadoEntrega]}</span><small className="estado-revision-tabla">{etiquetaEstadoRevision[documento.estadoRevision]}</small></td>
                <td><button className="accion-fila-tabla" onClick={(e) => { e.stopPropagation(); documento.archivo ? alAbrirDocumento(documento) : alSubirDocumento(documento) }} aria-label={documento.archivo ? `Revisar ${documento.nombre}` : `Subir ${documento.nombre}`}>{documento.archivo ? <ArrowRight size={15} /> : <UploadCloud size={15} />}</button></td>
              </tr>
            })}
            {tareasUsuario.length === 0 && <tr><td colSpan={6} className="vacio-tabla">No hay expedientes para estos filtros. <button onClick={limpiarFiltros}>Limpiar filtros</button></td></tr>}
          </tbody></table></div>
        </section>
        <aside className="inicio-atajos">
          <h2>{esJefe ? 'Accesos de gestión' : 'Tus instituciones'}</h2>
          {esJefe ? <>
            <button onClick={() => alNavegar('trazabilidad')}><span className="atajo-icono"><FileText size={16} /></span><span><strong>Trazabilidad</strong><small>Actividad y versiones</small></span><ArrowRight size={14} /></button>
            <button onClick={() => alNavegar('usuarios')}><span className="atajo-icono"><UsersRound size={16} /></span><span><strong>Usuarios y asignaciones</strong><small>Encargados y plazos</small></span><ArrowRight size={14} /></button>
            <button onClick={() => alNavegar('informes')}><span className="atajo-icono"><FileSearch size={16} /></span><span><strong>Informes oficiales</strong><small>Impresión y consulta</small></span><ArrowRight size={14} /></button>
            <button onClick={() => alNavegar('estadisticas')}><span className="atajo-icono"><Building2 size={16} /></span><span><strong>Estadísticas</strong><small>Avance del inventario</small></span><ArrowRight size={14} /></button>
          </> : [...new Set(tareasUsuario.map((documento) => documento.entidadId))].slice(0, 4).map((id) => {
            const entidad = entidadesPorId.get(id)
            return entidad ? <button key={id} onClick={() => alAbrirEntidad(entidad)}><span className="atajo-icono"><Building2 size={16} /></span><span><strong>{entidad.nombre}</strong><small>{entidad.ciudad} · {entidad.categoria}</small></span><ArrowRight size={14} /></button> : null
          })}
          <div className="aviso-inicio"><Bell size={15} /><span><strong>Revisa las observaciones</strong><small>Las correcciones y respuestas quedan en el historial.</small></span></div>
        </aside>
      </div>
    </main>
  )
}
