import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, BarChart3, Building2, FileText, History, MapPin, Maximize2, Minimize2, Printer, ShieldCheck, UsersRound } from 'lucide-react'
import { entidadesLaPaz } from './datos/territoriosBolivia'
import { inventarioInstitucionalLaPaz } from './datos/inventarioInstitucional'
import { categoriasDocumentales, documentosIniciales } from './datos/expedientesJuridicos'
import { guardarArchivoLocal } from './datos/almacenArchivos'
import { auditoriaInicial, usuariosIniciales } from './datos/usuariosYAuditoria'
import { BarraSuperiorInstitucional } from './componentes/administracion/BarraSuperiorInstitucional'
import { AccesoPublico } from './componentes/administracion/AccesoPublico'
import { ControlAtmosferaBolivia } from './componentes/mapa/ControlAtmosferaBolivia'
import { MapaOrbital3D } from './componentes/mapa/MapaOrbital3D'
import { VisorMaquetaPredio3D } from './componentes/mapa/VisorMaquetaPredio3D'
import { PanelExpedienteJuridico, type VistaPanel } from './componentes/juridico/PanelExpedienteJuridico'
import { VisorOcrTransformer } from './componentes/juridico/VisorOcrTransformer'
import { ConfirmarEntrega } from './componentes/juridico/ConfirmarEntrega'
import { HistorialTrazabilidad } from './componentes/juridico/HistorialTrazabilidad'
import { GestionRolesCrud } from './componentes/administracion/GestionRolesCrud'
import { InicioSistema } from './componentes/principal/InicioSistema'
import { ExpedientesSistema } from './componentes/principal/ExpedientesSistema'
import { InformeImprimible } from './componentes/juridico/InformeImprimible'
import type { Atmosfera, DocumentoJuridico, EntidadTerritorial, EventoAuditoria, PaginaSistema, RolUsuario, TonoAtmosfera, UsuarioDistrito } from './tipos/modelosSistema'

interface SesionActiva {
  nombre: string
  usuario: string
  rol: RolUsuario
}

const clavesAlmacenamiento = {
  sesion: 'iemb:sesion',
  tema: 'iemb:tema',
  documentos: 'iemb:expedientes',
  usuarios: 'iemb:usuarios',
  auditoria: 'iemb:trazabilidad',
}

type PestanaInicio = 'resumen' | 'expediente' | 'trazabilidad' | 'usuarios'

function cargarLocal<T>(clave: string, inicial: T): T {
  const valor = localStorage.getItem(clave)
  return valor ? JSON.parse(valor) as T : inicial
}

function guardarLocal<T>(clave: string, valor: T) {
  localStorage.setItem(clave, JSON.stringify(valor))
}

function horaBolivia() {
  return new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
}

function detectarTono(): TonoAtmosfera {
  const hora = Number(new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', hour: '2-digit', hourCycle: 'h23' }).format(new Date()))
  if (hora >= 6 && hora < 17) return 'dia'
  if (hora >= 17 && hora < 20) return 'tarde'
  return 'noche'
}

function crearEvento(accion: EventoAuditoria['accion'], detalle: string, sesion: SesionActiva, documento?: DocumentoJuridico, entidad?: EntidadTerritorial, estado = ''): EventoAuditoria {
  const ahora = new Date()
  return {
    id: `evento-${ahora.getTime()}-${Math.random().toString(16).slice(2, 6)}`,
    institucionId: entidad?.id ?? documento?.entidadId,
    documentoId: documento?.id,
    usuario: sesion.nombre,
    rol: sesion.rol,
    accion,
    detalle,
    fecha: new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'short', year: 'numeric' }).format(ahora),
    hora: new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(ahora),
    hash: `demo-${Math.random().toString(16).slice(2, 10)}`,
    estado,
    version: documento?.version,
  }
}

function nombreParaUsuario(usuario: string): string {
  return usuario.toLocaleUpperCase('es') === 'ADMIN' ? 'Samuel Arce Villarroel' : 'Pepe'
}

export function Aplicacion() {
  const entidades = useMemo(() => [...entidadesLaPaz, ...inventarioInstitucionalLaPaz], [])
  const entidadesPorId = useMemo(() => new Map(entidades.map((entidad) => [entidad.id, entidad])), [entidades])
  const [sesion, setSesion] = useState<SesionActiva | null>(() => cargarLocal(clavesAlmacenamiento.sesion, null))
  const [tema, setTema] = useState<'claro' | 'oscuro'>(() => cargarLocal(clavesAlmacenamiento.tema, 'oscuro'))
  const [pagina, setPagina] = useState<PaginaSistema>('inicio')
  const [atmosfera, setAtmosfera] = useState<Atmosfera>('auto')
  const [tonoAuto, setTonoAuto] = useState<TonoAtmosfera>(detectarTono)
  const [hora, setHora] = useState(horaBolivia)
  const [distrito, setDistrito] = useState('Todos los distritos')
  const [entidad, setEntidad] = useState<EntidadTerritorial | null>(() => entidades.find((item) => item.id === 'hospital-metodista-la-paz') ?? entidadesLaPaz[1])
  const [detalleAbierto, setDetalleAbierto] = useState(false)
  const [vistaPanel, setVistaPanel] = useState<VistaPanel>('expediente')
  const [pestanaInicio, setPestanaInicio] = useState<PestanaInicio>('resumen')
  const [panelExpandido, setPanelExpandido] = useState(false)
  const [documentos, setDocumentos] = useState<DocumentoJuridico[]>(() => cargarLocal(clavesAlmacenamiento.documentos, documentosIniciales))
  const [usuarios, setUsuarios] = useState<UsuarioDistrito[]>(() => cargarLocal(clavesAlmacenamiento.usuarios, usuariosIniciales))
  const [eventos, setEventos] = useState<EventoAuditoria[]>(() => cargarLocal(clavesAlmacenamiento.auditoria, auditoriaInicial))
  const [documentoActivo, setDocumentoActivo] = useState<DocumentoJuridico | null>(null)
  const [maquetaAbierta, setMaquetaAbierta] = useState(false)
  const [archivoPorConfirmar, setArchivoPorConfirmar] = useState<{ archivo: File; documento: DocumentoJuridico } | null>(null)
  const [documentoParaCarga, setDocumentoParaCarga] = useState<DocumentoJuridico | null>(null)
  const [mensajeError, setMensajeError] = useState('')
  const entradaGlobal = useRef<HTMLInputElement>(null)
  const tono = atmosfera === 'auto' ? tonoAuto : atmosfera

  const entidadesFiltradas = useMemo(() => distrito === 'Todos los distritos'
    ? entidades
    : entidades.filter((item) => item.distritoEclesiastico === distrito), [distrito, entidades])
  const ubicacionesFiltradas = useMemo(() => entidadesFiltradas.filter((item) => item.latitud !== undefined && item.longitud !== undefined), [entidadesFiltradas])
  const documentosEntidad = useMemo(() => documentos.filter((documento) => documento.entidadId === entidad?.id), [documentos, entidad])

  useEffect(() => {
    const temporizador = window.setInterval(() => {
      setHora(horaBolivia())
      setTonoAuto(detectarTono())
    }, 30_000)
    return () => window.clearInterval(temporizador)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    guardarLocal(clavesAlmacenamiento.tema, tema)
  }, [tema])

  useEffect(() => {
    if (sesion) guardarLocal(clavesAlmacenamiento.sesion, sesion)
    else localStorage.removeItem(clavesAlmacenamiento.sesion)
  }, [sesion])

  useEffect(() => {
    guardarLocal(clavesAlmacenamiento.documentos, documentos)
    guardarLocal(clavesAlmacenamiento.usuarios, usuarios)
    guardarLocal(clavesAlmacenamiento.auditoria, eventos)
  }, [documentos, usuarios, eventos])

  function iniciarSesion(usuarioIngresado: string, clave: string) {
    const identificador = usuarioIngresado.trim().toLocaleUpperCase('es')
    if (clave !== '12345' || !['ADMIN', 'PEPE'].includes(identificador)) return false
    const nuevaSesion: SesionActiva = {
      usuario: identificador,
      nombre: nombreParaUsuario(identificador),
      rol: identificador === 'ADMIN' ? 'JEFE' : 'ENCARGADO',
    }
    setSesion(nuevaSesion)
    setPagina('inicio')
    return true
  }

  function seleccionarEntidad(seleccionada: EntidadTerritorial) {
    setEntidad(seleccionada)
    setDistrito(seleccionada.distritoEclesiastico ?? 'Todos los distritos')
    setDetalleAbierto(true)
    setVistaPanel('expediente')
    setPestanaInicio('expediente')
    setPanelExpandido(false)
  }

  function abrirDocumento(documento: DocumentoJuridico) {
    const registro = entidadesPorId.get(documento.entidadId)
    if (registro) setEntidad(registro)
    setDocumentoActivo(documento)
  }

  function pedirCarga(documento: DocumentoJuridico) {
    if (!sesion) return
    setDocumentoParaCarga(documento)
    window.setTimeout(() => entradaGlobal.current?.click(), 0)
  }

  function recibirArchivo(evento: React.ChangeEvent<HTMLInputElement>) {
    const archivo = evento.target.files?.[0]
    if (archivo && documentoParaCarga) setArchivoPorConfirmar({ archivo, documento: documentoParaCarga })
    setDocumentoParaCarga(null)
    evento.target.value = ''
  }

  async function confirmarEntrega() {
    if (!archivoPorConfirmar || !sesion) return
    const { archivo, documento } = archivoPorConfirmar
    const ahora = new Date()
    const numeroVersion = Number(documento.version.replace(/\D/g, '')) || 0
    const nuevaVersion = `v.${String(numeroVersion + 1).padStart(2, '0')}`
    const clave = `${documento.id}-${Date.now()}`
    try {
      await guardarArchivoLocal(clave, archivo)
    } catch (error) {
      setMensajeError(error instanceof Error ? error.message : 'No se pudo guardar el archivo en este dispositivo.')
      return
    }
    const actualizada: DocumentoJuridico = {
      ...documento,
      archivo: archivo.name,
      archivoClave: clave,
      fechaSubida: ahora.toISOString(),
      estadoRevision: 'revision',
      version: nuevaVersion,
      esEjemplo: false,
      datosExtraidos: undefined,
      observacion: undefined,
      historialArchivos: [...(documento.historialArchivos ?? []), ...(documento.archivo && documento.archivoClave && documento.fechaSubida
        ? [{ nombre: documento.archivo, clave: documento.archivoClave, version: documento.version, fechaSubida: documento.fechaSubida }]
        : []), { nombre: archivo.name, clave, version: nuevaVersion, fechaSubida: ahora.toISOString() }],
    }
    setDocumentos((actuales) => actuales.map((item) => item.id === documento.id ? actualizada : item))
    const institucion = entidadesPorId.get(documento.entidadId)
    setEventos((actuales) => [crearEvento(documento.archivo ? 'REEMPLAZÓ VERSIÓN' : 'SUBIÓ', `${documento.nombre} · ${institucion?.nombre ?? 'Institución'}`, sesion, actualizada, institucion, `Versión ${nuevaVersion} · ${ahora.toLocaleTimeString('es-BO', { timeZone: 'America/La_Paz' })} BOT`), ...actuales])
    setArchivoPorConfirmar(null)
    setMensajeError('')
  }

  function corregirDatos(datosExtraidos: Record<string, string>) {
    if (!documentoActivo || !sesion || sesion.rol !== 'JEFE') return
    const actualizada = { ...documentoActivo, datosExtraidos }
    setDocumentos((actuales) => actuales.map((item) => item.id === actualizada.id ? actualizada : item))
    setDocumentoActivo(actualizada)
    setEventos((actuales) => [crearEvento('CORRIGIÓ', `${actualizada.nombre} · corrección de campos extraídos`, sesion, actualizada, entidadesPorId.get(actualizada.entidadId), actualizada.version), ...actuales])
  }

  function cambiarRevision(estadoRevision: DocumentoJuridico['estadoRevision'], accion: 'APROBÓ' | 'OBSERVÓ', observacion = '') {
    if (!documentoActivo || !sesion || sesion.rol !== 'JEFE') return
    const actualizada = { ...documentoActivo, estadoRevision, observacion: observacion || undefined }
    setDocumentos((actuales) => actuales.map((item) => item.id === actualizada.id ? actualizada : item))
    setDocumentoActivo(actualizada)
    setEventos((actuales) => [crearEvento(accion, `${actualizada.nombre} · ${observacion || estadoRevision}`, sesion, actualizada, entidadesPorId.get(actualizada.entidadId), actualizada.version), ...actuales])
  }

  function retirarArchivo() {
    if (!documentoActivo || !sesion || sesion.rol !== 'JEFE') return
    const actualizada: DocumentoJuridico = {
      ...documentoActivo,
      archivo: null,
      archivoClave: undefined,
      fechaSubida: null,
      estadoRevision: 'pendiente-carga',
      historialArchivos: (documentoActivo.historialArchivos ?? []).map((archivo) => archivo.clave === documentoActivo.archivoClave ? { ...archivo, retirado: true } : archivo),
    }
    setDocumentos((actuales) => actuales.map((item) => item.id === actualizada.id ? actualizada : item))
    setDocumentoActivo(actualizada)
    setEventos((actuales) => [crearEvento('RETIRÓ ARCHIVO', `${actualizada.nombre} · ${documentoActivo.archivo}`, sesion, actualizada, entidadesPorId.get(actualizada.entidadId), actualizada.version), ...actuales])
  }

  function guardarUsuario(usuario: UsuarioDistrito) {
    if (!sesion || sesion.rol !== 'JEFE') return
    setUsuarios((actuales) => actuales.some((actual) => actual.id === usuario.id) ? actuales.map((actual) => actual.id === usuario.id ? usuario : actual) : [usuario, ...actuales])
    const institucion = entidades.find((item) => item.nombre === usuario.entidad)
    const categoria = categoriasDocumentales.find((item) => usuario.tarea.toLocaleLowerCase('es').includes(item.toLocaleLowerCase('es')))
    if (institucion && categoria) {
      setDocumentos((actuales) => actuales.map((documento) => documento.entidadId === institucion.id && documento.nombre === categoria
        ? { ...documento, responsable: usuario.nombre, fechaLimite: usuario.fechaLimite }
        : documento))
    }
    setEventos((actuales) => [crearEvento('ASIGNÓ TAREA', `${usuario.tarea} · ${usuario.entidad}`, sesion, undefined, institucion, `Plazo ${usuario.fechaLimite}`), ...actuales])
  }

  function alternarUsuario(id: string) {
    if (!sesion || sesion.rol !== 'JEFE') return
    setUsuarios((actuales) => actuales.map((usuario) => usuario.id === id ? { ...usuario, activo: !usuario.activo } : usuario))
  }

  function eliminarUsuario(usuario: UsuarioDistrito) {
    if (!sesion || sesion.rol !== 'JEFE') return
    setUsuarios((actuales) => actuales.filter((actual) => actual.id !== usuario.id))
    setEventos((actuales) => [crearEvento('ELIMINÓ', `Asignación de ${usuario.nombre} · ${usuario.distrito}`, sesion, undefined, undefined, 'Acceso y asignación eliminados'), ...actuales])
  }

  function cambiarDistrito(nuevoDistrito: string) {
    setDistrito(nuevoDistrito)
    const primera = nuevoDistrito === 'Todos los distritos' ? null : entidades.find((item) => item.distritoEclesiastico === nuevoDistrito)
    if (primera) seleccionarEntidad(primera)
  }

  function guardarObservacion(nota: string) {
    if (documentoActivo) cambiarRevision('observado', 'OBSERVÓ', nota)
  }

  const documentoImpresion = documentos.find((documento) => documento.esEjemplo) ?? documentos[0]
  const entidadImpresion = entidadesPorId.get(documentoImpresion.entidadId) ?? entidades[0]

  if (!sesion) {
    return <AccesoPublico
      entidades={ubicacionesFiltradas}
      entidadActiva={entidad}
      alSeleccionarEntidad={seleccionarEntidad}
      tema={tema}
      tono={tono}
      alIngresar={iniciarSesion}
      alCambiarTema={() => setTema((actual) => actual === 'oscuro' ? 'claro' : 'oscuro')}
    />
  }

  return (
    <div className={`sistema-autenticado tema-${tema} ambiente-${tono}`}>
      <BarraSuperiorInstitucional
        rol={sesion.rol}
        nombre={sesion.nombre}
        hora={hora}
        pagina={pagina}
        tema={tema}
        alCambiarPagina={setPagina}
        alCambiarTema={() => setTema((actual) => actual === 'oscuro' ? 'claro' : 'oscuro')}
        alCerrarSesion={() => { setSesion(null); setPagina('inicio') }}
      />
      <div className="sistema-contenido">
      {pagina !== 'inicio' && <div className="barra-retroceso"><button onClick={() => setPagina('inicio')}><ArrowLeft size={18} /> ATRÁS</button><span>{pagina === 'territorio' ? 'TERRITORIO' : pagina.toLocaleUpperCase('es')}</span></div>}
      {pagina === 'inicio' && <main className="inicio-dashboard">
        <section className="dashboard-mapa" aria-label="Mapa institucional">
          <div className="dashboard-mapa-titulo"><strong>MAPA INSTITUCIONAL</strong><span>LA PAZ · BOLIVIA</span></div>
          <MapaOrbital3D entidades={ubicacionesFiltradas} entidadActiva={detalleAbierto ? entidad : null} tono={tono} panelAbierto={false} alSeleccionar={seleccionarEntidad} />
          <div className="dashboard-mapa-pie"><span>{ubicacionesFiltradas.length} PUNTOS GEOREFERENCIADOS</span><span>UBICACIONES APROXIMADAS O DE DEMOSTRACIÓN</span></div>
          <div className="dashboard-atmosfera"><ControlAtmosferaBolivia atmosfera={atmosfera} tonoActual={tono} alCambiar={setAtmosfera} /></div>
        </section>
        <section className={`dashboard-panel ${panelExpandido ? 'dashboard-panel-expandido' : ''}`} aria-label="Panel de información">
          <nav className="dashboard-pestanas" aria-label="Secciones del inicio">
            {([
              ['resumen', 'RESUMEN', BarChart3],
              ['expediente', 'EXPEDIENTE', FileText],
              ['trazabilidad', 'TRAZABILIDAD', History],
              ...(sesion.rol === 'JEFE' ? [['usuarios', 'USUARIOS', UsersRound] as const] : []),
            ] as const).map(([id, titulo, Icono]) => <button key={id} className={pestanaInicio === id ? 'activa' : ''} onClick={() => { setPestanaInicio(id); setPanelExpandido(false) }} aria-current={pestanaInicio === id ? 'page' : undefined}><Icono size={19} /><span>{titulo}</span></button>)}
            <button className="dashboard-ampliar" onClick={() => setPanelExpandido((actual) => !actual)} aria-label={panelExpandido ? 'Restaurar vista dividida' : 'Ampliar panel'}>
              {panelExpandido ? <Minimize2 size={20} /> : <Maximize2 size={20} />}<span>{panelExpandido ? 'RESTAURAR' : 'AMPLIAR'}</span>
            </button>
          </nav>
          <div className="dashboard-panel-contenido">
            {pestanaInicio === 'resumen' && <InicioSistema
              rol={sesion.rol}
              nombre={sesion.nombre}
              entidades={entidades}
              documentos={documentos}
              usuarios={usuarios}
              alAbrirEntidad={seleccionarEntidad}
              alAbrirDocumento={abrirDocumento}
              alNavegar={setPagina}
              alSubirDocumento={pedirCarga}
            />}
            {pestanaInicio === 'expediente' && <PanelExpedienteJuridico
              distrito={distrito}
              alCambiarDistrito={cambiarDistrito}
              entidades={entidadesFiltradas}
              entidadActiva={entidad}
              alSeleccionarEntidad={seleccionarEntidad}
              documentos={documentosEntidad}
              alAbrirDocumento={abrirDocumento}
              alSubirDocumento={(archivo, documento) => setArchivoPorConfirmar({ archivo, documento })}
              rolEsJefe={sesion.rol === 'JEFE'}
              vista="expediente"
              alCambiarVista={setVistaPanel}
              eventos={eventos}
              usuarios={usuarios}
              alGuardarUsuario={guardarUsuario}
              alAlternarUsuario={alternarUsuario}
              alEliminarUsuario={eliminarUsuario}
              mostrarPestanas={false}
            />}
            {pestanaInicio === 'trazabilidad' && <HistorialTrazabilidad eventos={eventos} />}
            {pestanaInicio === 'usuarios' && sesion.rol === 'JEFE' && <GestionRolesCrud usuarios={usuarios} entidades={entidades} alGuardar={guardarUsuario} alAlternar={alternarUsuario} alEliminar={eliminarUsuario} />}
          </div>
        </section>
      </main>}
      {pagina === 'territorio' && <section className="espacio-trabajo espacio-trabajo-autenticado">
        <MapaOrbital3D entidades={ubicacionesFiltradas} entidadActiva={detalleAbierto ? entidad : null} tono={tono} panelAbierto={detalleAbierto} alSeleccionar={seleccionarEntidad} />
        <div className="panel-izquierdo">
          <div className="panel-mapa-identidad"><span><MapPin size={16} /></span><div><strong>Territorio y distritos</strong><small>La Paz · directorio institucional</small></div></div>
          <div className="panel-bolivia-resumen"><span>INSTITUCIONES GEOREFERENCIADAS</span><strong>{String(ubicacionesFiltradas.length).padStart(2, '0')} <small>/ {String(entidades.length).padStart(2, '0')}</small></strong><div><i style={{ width: `${Math.min(100, (ubicacionesFiltradas.length / entidades.length) * 100)}%` }} /></div><small>Los puntos señalados son aproximados o simulados si se indica en su ficha.</small></div>
          <div className="panel-lateral-cierre"><span><i /> INVENTARIO 2024 + DEMOSTRACIÓN</span><span>{entidadesFiltradas.length} instituciones</span></div>
        </div>
        {detalleAbierto && entidad && <section className="panel-derecho-capa panel-derecho-territorio">
          <PanelExpedienteJuridico
            distrito={distrito}
            alCambiarDistrito={cambiarDistrito}
            entidades={entidadesFiltradas}
            entidadActiva={entidad}
            alSeleccionarEntidad={seleccionarEntidad}
            documentos={documentosEntidad}
            alAbrirDocumento={abrirDocumento}
            alSubirDocumento={(archivo, documento) => setArchivoPorConfirmar({ archivo, documento })}
            rolEsJefe={sesion.rol === 'JEFE'}
            vista={vistaPanel}
            alCambiarVista={setVistaPanel}
            eventos={eventos}
            usuarios={usuarios}
            alGuardarUsuario={guardarUsuario}
            alAlternarUsuario={alternarUsuario}
            alEliminarUsuario={eliminarUsuario}
          />
        </section>}
        <div className="panel-mapa-superior"><div className="miga-mapa"><span>La Paz</span><span className="separador-miga">/</span><strong>{entidad?.ciudad ?? 'Explora por ciudad'}</strong>{entidad && <><span className="separador-miga">/</span><span>{entidad.distritoEclesiastico ?? 'Distrito pendiente'}</span></>}</div><ControlAtmosferaBolivia atmosfera={atmosfera} tonoActual={tono} alCambiar={setAtmosfera} /></div>
        {detalleAbierto && entidad && <div className="tarjeta-predio-flotante"><span className="tarjeta-predio-icono"><Building2 size={16} /></span><div><span className="etiqueta-seccion">FICHA INSTITUCIONAL</span><strong>{entidad.nombre}</strong><small>{entidad.ciudad} · {entidad.ubicacionAproximada ? 'Ubicación aproximada de demostración' : entidad.direccion}</small></div><div className="acciones-vistas"><button onClick={() => abrirDocumento(documentosEntidad.find((documento) => documento.esEjemplo) ?? documentosEntidad[0])}><FileText size={14} /> Expediente</button><button onClick={() => setMaquetaAbierta(true)}><Building2 size={14} /> Maqueta 3D</button></div></div>}
        {!detalleAbierto && <div className="directorio-sobre-mapa"><h2>Explora instituciones de La Paz</h2><p>Elige un marcador o busca una entidad en el directorio para abrir la misma ficha jurídica.</p><div>{entidadesFiltradas.slice(0, 5).map((institucion) => <button key={institucion.id} onClick={() => seleccionarEntidad(institucion)}><span><Building2 size={15} /></span><strong>{institucion.nombre}</strong><small>{institucion.ciudad}</small><ArrowRight size={14} /></button>)}</div></div>}
      </section>}
      {pagina === 'expedientes' && <ExpedientesSistema documentos={documentos} entidades={entidades} rol={sesion.rol} alAbrirDocumento={abrirDocumento} alSubirDocumento={pedirCarga} />}
      {pagina === 'trazabilidad' && <div className="pagina-sistema pagina-trazabilidad"><HistorialTrazabilidad eventos={eventos} /></div>}
      {pagina === 'usuarios' && (sesion.rol === 'JEFE'
        ? <div className="pagina-sistema"><GestionRolesCrud usuarios={usuarios} entidades={entidades} alGuardar={guardarUsuario} alAlternar={alternarUsuario} alEliminar={eliminarUsuario} /></div>
        : <div className="pagina-sistema sin-permiso-pagina">La gestión de usuarios está disponible para el perfil Jefe.</div>)}
      {pagina === 'informes' && <main className="pagina-sistema pagina-informes"><div className="titulo-pagina"><div><h1>Informes jurídicos</h1><p>Imprime un informe individual con la última revisión del expediente.</p></div><button className="boton-primario" onClick={() => window.print()}><Printer size={15} /> Imprimir informe</button></div><InformeImprimible documento={documentoImpresion} entidad={entidadImpresion} /></main>}
      {pagina === 'estadisticas' && <main className="pagina-sistema"><div className="titulo-pagina"><div><h1>Estadísticas del inventario</h1><p>Indicadores derivados de las seis categorías documentales por institución.</p></div></div><section className="graficos-resumen"><div className="grafico-barras"><h2>Estado de revisión</h2>{(['aprobado', 'revision', 'observado', 'pendiente-carga'] as const).map((estado) => { const cantidad = documentos.filter((documento) => documento.estadoRevision === estado).length; const porcentaje = Math.round((cantidad / Math.max(documentos.length, 1)) * 100); return <div className="barra-estadistica" key={estado}><span>{estado === 'revision' ? 'En revisión' : estado === 'pendiente-carga' ? 'Pendiente de carga' : estado === 'aprobado' ? 'Aprobado' : 'Observado'}</span><i><em className={`barra-${estado}`} style={{ width: `${porcentaje}%` }} /></i><strong>{cantidad}</strong></div> })}</div><div className="grafico-barras"><h2>Avance por categoría</h2>{categoriasDocumentales.map((categoria) => { const total = documentos.filter((documento) => documento.nombre === categoria).length; const aprobado = documentos.filter((documento) => documento.nombre === categoria && documento.estadoRevision === 'aprobado').length; return <div className="barra-estadistica" key={categoria}><span>{categoria}</span><i><em className="barra-aprobado" style={{ width: `${total ? aprobado / total * 100 : 0}%` }} /></i><strong>{aprobado}/{total}</strong></div> })}</div></section><button className="boton-enlace-listado" onClick={() => setPagina('expedientes')}><BarChart3 size={15} /> Ver registros que componen los indicadores <ArrowRight size={14} /></button></main>}
      {pagina === 'perfil' && <main className="pagina-sistema pagina-perfil"><div className="titulo-pagina"><div><h1>Mi perfil</h1><p>Sesión demostrativa y preferencias de lectura.</p></div></div><section className="ficha-perfil"><div className="avatar-perfil-grande">{sesion.nombre.split(' ').map((parte) => parte[0]).slice(0, 2).join('')}</div><div><h2>{sesion.nombre}</h2><p>{sesion.usuario} · {sesion.rol === 'JEFE' ? 'Administrador nacional' : 'Encargado distrital'}</p><span><ShieldCheck size={14} /> Sesión local de demostración</span></div><button className="boton-secundario" onClick={() => setTema((actual) => actual === 'oscuro' ? 'claro' : 'oscuro')}>Cambiar a tema {tema === 'oscuro' ? 'claro' : 'oscuro'}</button></section></main>}
      </div>

      <input ref={entradaGlobal} type="file" accept="image/*,.pdf" className="entrada-archivo-oculta" onChange={recibirArchivo} />
      {mensajeError && <div className="aviso-error-global" role="alert">{mensajeError}<button onClick={() => setMensajeError('')}>Cerrar</button></div>}
      <AnimatePresence>
        {documentoActivo && <VisorOcrTransformer
          key={documentoActivo.id}
          documento={documentoActivo}
          entidad={entidadesPorId.get(documentoActivo.entidadId) ?? entidad ?? entidades[0]}
          alCerrar={() => setDocumentoActivo(null)}
          alGuardarCorrecciones={corregirDatos}
          alObservar={guardarObservacion}
          alAprobar={() => cambiarRevision('aprobado', 'APROBÓ')}
          alRetirarArchivo={retirarArchivo}
          puedeRevisar={sesion.rol === 'JEFE'}
        />}
      </AnimatePresence>
      <AnimatePresence>
        {archivoPorConfirmar && <ConfirmarEntrega
          documento={archivoPorConfirmar.documento}
          entidad={entidadesPorId.get(archivoPorConfirmar.documento.entidadId) ?? entidades[0]}
          archivo={archivoPorConfirmar.archivo}
          alConfirmar={confirmarEntrega}
          alCancelar={() => setArchivoPorConfirmar(null)}
        />}
      </AnimatePresence>
      <AnimatePresence>
        {maquetaAbierta && entidad && <VisorMaquetaPredio3D entidad={entidad} tono={tono} alCerrar={() => setMaquetaAbierta(false)} />}
      </AnimatePresence>
    </div>
  )
}
