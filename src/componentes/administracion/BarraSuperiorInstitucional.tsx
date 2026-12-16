import { ArrowLeft, Bell, ChevronRight, FileSearch, LogOut, Menu, Moon, Search, SlidersHorizontal, Sun, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { buscarDocumentos, buscarEntidades, departamentoDe, etiquetasFiltro, tiposDocumentoFiltro, tiposInstitucionFiltro } from '../../datos/filtrosSistema'
import type { FiltrosSistema } from '../../datos/filtrosSistema'
import type { DocumentoJuridico, EntidadTerritorial, PaginaSistema, RolUsuario, UsuarioDistrito } from '../../tipos/modelosSistema'

interface Props {
  rol: RolUsuario
  nombre: string
  hora: string
  pagina: PaginaSistema
  tema: 'claro' | 'oscuro'
  consulta: string
  filtros: FiltrosSistema
  entidadActiva: EntidadTerritorial | null
  entidades: EntidadTerritorial[]
  documentos: DocumentoJuridico[]
  usuarios: UsuarioDistrito[]
  alCambiarConsulta: (consulta: string) => void
  alCambiarFiltros: (filtros: FiltrosSistema) => void
  alLimpiarFiltros: () => void
  alCambiarPagina: (pagina: PaginaSistema) => void
  alCambiarTema: () => void
  alCerrarSesion: () => void
  alVolver: () => void
  alSeleccionarEntidad: (entidad: EntidadTerritorial) => void
  alAbrirDocumento: (documento: DocumentoJuridico) => void
  alAlternarMenu: () => void
}

const titulosPagina: Record<PaginaSistema, string> = {
  inicio: 'Resumen ejecutivo',
  territorio: 'Mapa territorial',
  expedientes: 'Expedientes jurídicos',
  trazabilidad: 'Trazabilidad documental',
  usuarios: 'Usuarios y asignaciones',
  informes: 'Informes',
  estadisticas: 'Estadísticas',
  perfil: 'Mi perfil',
}

export function BarraSuperiorInstitucional({
  rol, nombre, hora, pagina, tema, consulta, filtros, entidadActiva, entidades, documentos, usuarios,
  alCambiarConsulta, alCambiarFiltros, alLimpiarFiltros, alCambiarPagina, alCambiarTema, alCerrarSesion,
  alVolver, alSeleccionarEntidad, alAbrirDocumento, alAlternarMenu,
}: Props) {
  const [mostrarFiltros, setMostrarFiltros] = useState(false)
  const [busquedaAbierta, setBusquedaAbierta] = useState(false)
  const [buscarInstitucionFiltro, setBuscarInstitucionFiltro] = useState('')
  const [buscarDocumentoFiltro, setBuscarDocumentoFiltro] = useState('')
  const entidadesPorId = useMemo(() => new Map(entidades.map((entidad) => [entidad.id, entidad])), [entidades])
  const texto = consulta.trim()
  const coincidenciasEntidades = useMemo(() => buscarEntidades(entidades, documentos, filtros, texto).slice(0, 5), [entidades, documentos, filtros, texto])
  const coincidenciasDocumentos = useMemo(() => buscarDocumentos(documentos, entidadesPorId, filtros, texto).slice(0, 5), [documentos, entidadesPorId, filtros, texto])
  const filtrosActivos = etiquetasFiltro(filtros, usuarios, entidades)
  const mostrarResultados = busquedaAbierta && (Boolean(texto) || filtrosActivos.length > 0)
  const departamentos = Array.from(new Set(entidades.map(departamentoDe).filter(Boolean))).sort()
  const ciudades = Array.from(new Set(entidades.map((entidad) => entidad.ciudad))).sort()
  const distritos = Array.from(new Set(entidades.map((entidad) => entidad.distritoEclesiastico).filter((distrito): distrito is string => Boolean(distrito)))).sort()
  const institucionesFiltradas = entidades.filter((entidad) => `${entidad.nombre} ${entidad.ciudad}`.toLocaleLowerCase('es').includes(buscarInstitucionFiltro.toLocaleLowerCase('es')))
  const tiposDocumentalesFiltrados = tiposDocumentoFiltro.filter((tipo) => tipo.toLocaleLowerCase('es').includes(buscarDocumentoFiltro.toLocaleLowerCase('es')))
  const ruta = pagina === 'territorio' && entidadActiva ? ['Territorio', entidadActiva.ciudad, entidadActiva.nombre] : ['Inicio', titulosPagina[pagina]]

  function cambiarFiltro<K extends keyof FiltrosSistema>(campo: K, valor: FiltrosSistema[K]) {
    alCambiarFiltros({ ...filtros, [campo]: valor })
    setBusquedaAbierta(true)
  }

  function abrirEntidad(entidad: EntidadTerritorial) {
    alSeleccionarEntidad(entidad)
    alCambiarPagina('territorio')
    alCambiarConsulta('')
    setBusquedaAbierta(false)
  }

  function abrirDocumento(documento: DocumentoJuridico) {
    alAbrirDocumento(documento)
    alCambiarConsulta('')
    setBusquedaAbierta(false)
  }

  return (
    <header className="barra-institucional">
      <div className="barra-principal">
        <div className="barra-ruta">
          <button className="boton-menu-movil" onClick={alAlternarMenu} aria-label="Abrir navegación"><Menu size={21} /></button>
          {pagina !== 'inicio' && <button className="boton-volver-ruta" onClick={alVolver} aria-label="Volver a la página anterior"><ArrowLeft size={19} /><span className="boton-volver-texto">ATRÁS</span></button>}
          <nav className="migas-pan" aria-label="Ruta de navegación">
            {ruta.map((parte, indice) => <span key={`${parte}-${indice}`} className={indice === ruta.length - 1 ? 'miga-actual' : ''}>{indice > 0 && <ChevronRight size={15} />}{parte}</span>)}
          </nav>
        </div>
        <div className="perfil-app">
          <button className="alertas-app" onClick={() => alCambiarPagina('trazabilidad')} aria-label="Consultar actividad reciente"><Bell size={19} /><i /></button>
          <span className="reloj-app">{hora} <small>BOT</small></span>
          <button className="tema-app" onClick={alCambiarTema} aria-label={`Cambiar a tema ${tema === 'oscuro' ? 'claro' : 'oscuro'}`}>
            {tema === 'oscuro' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="perfil-app-boton" onClick={() => alCambiarPagina('perfil')} aria-label={`Abrir perfil de ${nombre}`}>
            <span className="avatar-app">{nombre.split(' ').map((parte) => parte[0]).slice(0, 2).join('').toLocaleUpperCase('es')}</span>
            <span className="perfil-app-nombre"><strong>{nombre}</strong><small>{rol === 'JEFE' ? 'ADMINISTRADOR' : 'ENCARGADO'} · {hora} BOT</small></span>
          </button>
          <button className="salir-app" onClick={alCerrarSesion} aria-label="Cerrar sesión"><LogOut size={15} /></button>
        </div>
      </div>

      <div className="barra-segundo-bloque">
        <div className="busqueda-global">
          <Search size={19} aria-hidden="true" />
          <input
            value={consulta}
            onFocus={() => setBusquedaAbierta(true)}
            onChange={(evento) => { alCambiarConsulta(evento.target.value); setBusquedaAbierta(true) }}
            onKeyDown={(evento) => {
              if (evento.key === 'Escape') setBusquedaAbierta(false)
              if (evento.key === 'Enter' && coincidenciasEntidades[0]) abrirEntidad(coincidenciasEntidades[0])
            }}
            placeholder="Buscar institución, documento o encargado"
            aria-label="Buscar institución, documento o encargado"
          />
          {consulta && <button className="limpiar-busqueda-global" onClick={() => alCambiarConsulta('')} aria-label="Limpiar búsqueda"><X size={16} /></button>}
          <button className={`boton-filtros-globales ${mostrarFiltros ? 'filtros-abiertos' : ''}`} onClick={() => setMostrarFiltros((actual) => !actual)} aria-expanded={mostrarFiltros} aria-controls="filtros-busqueda">
            <SlidersHorizontal size={17} /> FILTROS{filtrosActivos.length > 0 && <span>{filtrosActivos.length}</span>}
          </button>
          {mostrarResultados && <div className="resultados-globales">
            {coincidenciasEntidades.length > 0 && <section><h2>INSTITUCIONES</h2>{coincidenciasEntidades.map((entidad) => <button key={entidad.id} onClick={() => abrirEntidad(entidad)}><strong>{entidad.nombre}</strong><small>{entidad.ciudad} · {entidad.categoria}</small></button>)}</section>}
            {coincidenciasDocumentos.length > 0 && <section><h2>DOCUMENTOS</h2>{coincidenciasDocumentos.map((documento) => <button key={documento.id} onClick={() => abrirDocumento(documento)}><strong>{documento.nombre}</strong><small>{entidadesPorId.get(documento.entidadId)?.nombre ?? 'Institución'} · {documento.responsable}</small></button>)}</section>}
            {filtros.tipoDocumento === 'Informes' && rol === 'JEFE' && <section><h2>INFORMES</h2><button onClick={() => { alCambiarPagina('informes'); setBusquedaAbierta(false) }}><strong>Informes jurídicos</strong><small>Consulta e impresión oficial</small></button></section>}
            {coincidenciasEntidades.length === 0 && coincidenciasDocumentos.length === 0 && !(filtros.tipoDocumento === 'Informes' && rol === 'JEFE') && <p>No hay resultados para los filtros seleccionados.</p>}
          </div>}
        </div>
        {mostrarFiltros && <div className="filtros-globales" id="filtros-busqueda" aria-label="Filtros de búsqueda">
          <label>FECHA DESDE<input type="date" value={filtros.desde} onChange={(evento) => cambiarFiltro('desde', evento.target.value)} /></label>
          <label>FECHA HASTA<input type="date" value={filtros.hasta} onChange={(evento) => cambiarFiltro('hasta', evento.target.value)} /></label>
          <fieldset className="filtro-opciones filtro-opciones-documento">
            <legend>TIPO DOCUMENTAL</legend>
            <input className="buscador-opciones-filtro" value={buscarDocumentoFiltro} onChange={(evento) => setBuscarDocumentoFiltro(evento.target.value)} placeholder="Buscar documento" aria-label="Buscar tipo documental" />
            <div className="lista-opciones-filtro">
              <label><input type="checkbox" checked={!filtros.tipoDocumento} onChange={() => cambiarFiltro('tipoDocumento', '')} />TODOS</label>
              {tiposDocumentalesFiltrados.map((tipo) => <label key={tipo}><input type="checkbox" checked={filtros.tipoDocumento === tipo} onChange={() => cambiarFiltro('tipoDocumento', filtros.tipoDocumento === tipo ? '' : tipo)} />{tipo}</label>)}
            </div>
          </fieldset>
          <label>DEPARTAMENTO<select value={filtros.departamento} onChange={(evento) => cambiarFiltro('departamento', evento.target.value)}><option value="">Todos</option>{departamentos.map((departamento) => <option key={departamento}>{departamento}</option>)}</select></label>
          <label>CIUDAD<select value={filtros.ciudad} onChange={(evento) => cambiarFiltro('ciudad', evento.target.value)}><option value="">Todas</option>{ciudades.map((ciudad) => <option key={ciudad}>{ciudad}</option>)}</select></label>
          <fieldset className="filtro-opciones filtro-opciones-institucion">
            <legend>INSTITUCIÓN</legend>
            <input className="buscador-opciones-filtro" value={buscarInstitucionFiltro} onChange={(evento) => setBuscarInstitucionFiltro(evento.target.value)} placeholder="Buscar institución" aria-label="Buscar institución" />
            <div className="lista-opciones-filtro">
              <label><input type="checkbox" checked={!filtros.institucionId} onChange={() => cambiarFiltro('institucionId', '')} />TODAS</label>
              {institucionesFiltradas.map((entidad) => <label key={entidad.id}><input type="checkbox" checked={filtros.institucionId === entidad.id} onChange={() => cambiarFiltro('institucionId', filtros.institucionId === entidad.id ? '' : entidad.id)} />{entidad.nombre} · {entidad.ciudad}</label>)}
            </div>
          </fieldset>
          <label>CATEGORÍA<select value={filtros.tipoInstitucion} onChange={(evento) => cambiarFiltro('tipoInstitucion', evento.target.value)}><option value="">Todas</option>{tiposInstitucionFiltro.map((tipo) => <option key={tipo}>{tipo}</option>)}</select></label>
          <label>RESPONSABLE<select value={filtros.responsable} onChange={(evento) => cambiarFiltro('responsable', evento.target.value)}><option value="">Todos</option>{usuarios.map((usuario) => <option key={usuario.id} value={usuario.nombre}>{usuario.nombre}</option>)}</select></label>
          <label>DISTRITO ECLESIÁSTICO<select value={filtros.distrito} onChange={(evento) => cambiarFiltro('distrito', evento.target.value)}><option value="">Todos</option>{distritos.map((distrito) => <option key={distrito}>{distrito}</option>)}</select></label>
          <div className="filtros-globales-pie">
            <span>{filtrosActivos.length ? `${filtrosActivos.length} FILTROS ACTIVOS` : 'SIN FILTROS ACTIVOS'}</span>
            {rol === 'JEFE' && filtros.tipoDocumento === 'Informes' && <button onClick={() => { alCambiarPagina('informes'); setMostrarFiltros(false) }}><FileSearch size={15} /> ABRIR INFORMES</button>}
            <button onClick={alLimpiarFiltros}><X size={15} /> LIMPIAR FILTROS</button>
          </div>
        </div>}
      </div>
    </header>
  )
}
