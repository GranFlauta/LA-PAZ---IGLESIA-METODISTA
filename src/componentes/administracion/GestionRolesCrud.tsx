import { useState } from 'react'
import { Check, MoreHorizontal, Plus, Search, Shield, UserRound, X } from 'lucide-react'
import { distritosLaPaz } from '../../datos/territoriosBolivia'
import { categoriasDocumentales } from '../../datos/expedientesJuridicos'
import type { EntidadTerritorial, UsuarioDistrito } from '../../tipos/modelosSistema'

interface Props {
  usuarios: UsuarioDistrito[]
  entidades: EntidadTerritorial[]
  alGuardar: (usuario: UsuarioDistrito) => void
  alAlternar: (id: string) => void
  alEliminar: (usuario: UsuarioDistrito) => void
}

const usuarioVacio: UsuarioDistrito = { id: '', nombre: '', correo: '', rol: 'ENCARGADO', distrito: 'El Alto', entidad: 'Iglesia Metodista N.º 2', tarea: '', fechaLimite: '2026-12-22', activo: true }

export function GestionRolesCrud({ usuarios, entidades, alGuardar, alAlternar, alEliminar }: Props) {
  const [busqueda, setBusqueda] = useState('')
  const [formulario, setFormulario] = useState<UsuarioDistrito | null>(null)
  const [aviso, setAviso] = useState('')
  const filtrados = usuarios.filter((usuario) => `${usuario.nombre} ${usuario.distrito} ${usuario.entidad}`.toLocaleLowerCase('es').includes(busqueda.toLocaleLowerCase('es')))
  const entidadesDistrito = entidades.filter((entidad) => entidad.distritoEclesiastico === formulario?.distrito || entidad.nombre === formulario?.entidad)

  function guardar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    if (!formulario || !formulario.nombre.trim() || !formulario.correo.trim() || !formulario.tarea.trim()) return
    alGuardar({ ...formulario, id: formulario.id || `u-${Date.now()}` })
    setFormulario(null)
    setAviso('Asignación guardada correctamente')
    window.setTimeout(() => setAviso(''), 2800)
  }

  return (
    <section className="panel-secundario gestion-roles-crud">
      <div className="panel-secundario-cabecera"><div><span className="etiqueta-seccion">ADMINISTRACIÓN NACIONAL</span><h2>Usuarios, roles y tareas</h2><p>Gestiona responsables distritales y asigna plazos de entrega documental.</p></div><button className="boton-primario boton-nuevo-usuario" onClick={() => setFormulario({ ...usuarioVacio })}><Plus size={15} /> Nuevo encargado</button></div>
      <div className="resumen-usuarios"><div><strong>{usuarios.length.toString().padStart(2, '0')}</strong><span>Usuarios registrados</span></div><div><strong>{usuarios.filter((u) => u.activo).length.toString().padStart(2, '0')}</strong><span>Encargados activos</span></div><div><strong>{usuarios.filter((u) => u.tarea).length.toString().padStart(2, '0')}</strong><span>Tareas asignadas</span></div></div>
      <label className="buscador-usuarios"><Search size={16} /><input value={busqueda} onChange={(evento) => setBusqueda(evento.target.value)} placeholder="Buscar por nombre, distrito o predio…" /><span>FILTRAR</span></label>
      <div className="tabla-usuarios">
        <div className="fila-usuario fila-usuario-titulos"><span>ENCARGADO</span><span>DISTRITO / PREDIO</span><span>TAREA DOCUMENTAL</span><span>FECHA LÍMITE</span><span>ESTADO</span><span /></div>
        {filtrados.map((usuario) => (
          <div className="fila-usuario" key={usuario.id}>
            <div className="usuario-celda" data-etiqueta="ENCARGADO"><span className="avatar-usuario"><UserRound size={15} /></span><span><strong>{usuario.nombre}</strong><small>{usuario.correo}</small></span></div>
            <div className="distrito-celda" data-etiqueta="DISTRITO / PREDIO"><strong>{usuario.distrito}</strong><small>{usuario.entidad}</small></div>
            <div className="tarea-celda" data-etiqueta="TAREA DOCUMENTAL"><span>{usuario.tarea}</span><small><Shield size={11} /> {usuario.rol}</small></div>
            <div className="fecha-celda" data-etiqueta="FECHA LÍMITE">{new Date(`${usuario.fechaLimite}T12:00:00`).toLocaleDateString('es-BO', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
            <span className={`usuario-estado ${usuario.activo ? 'usuario-activo' : 'usuario-inactivo'}`} data-etiqueta="ESTADO"><i />{usuario.activo ? 'Activo' : 'Inactivo'}</span>
            <button className="boton-icono boton-accion-usuario" onClick={() => setFormulario({ ...usuario })} aria-label={`Editar ${usuario.nombre}`}><MoreHorizontal size={18} /></button>
          </div>
        ))}
        {!filtrados.length && <p className="sin-resultados">No hay responsables con ese criterio.</p>}
      </div>
      {aviso && <div className="aviso-guardado"><Check size={15} />{aviso}</div>}
      {formulario && (
        <div className="cortina-modal formulario-cortina" onMouseDown={(evento) => evento.target === evento.currentTarget && setFormulario(null)}>
          <form className="formulario-usuario" onSubmit={guardar}>
            <div className="formulario-cabecera"><div><span className="etiqueta-seccion">ASIGNACIÓN DE DISTRITO</span><h3>{formulario.id ? 'Editar encargado' : 'Registrar encargado'}</h3></div><button type="button" className="boton-icono" onClick={() => setFormulario(null)} aria-label="Cerrar formulario"><X size={18} /></button></div>
            <label>Nombre completo<input required value={formulario.nombre} onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })} placeholder="Nombre del encargado" /></label>
            <label>Correo institucional<input required type="email" value={formulario.correo} onChange={(e) => setFormulario({ ...formulario, correo: e.target.value })} placeholder="nombre@iemb.org.bo" /></label>
            <div className="formulario-doble"><label>Distrito eclesiástico<select value={formulario.distrito} onChange={(e) => { const distrito = e.target.value; const entidad = entidades.find((item) => item.distritoEclesiastico === distrito); setFormulario({ ...formulario, distrito, entidad: entidad?.nombre ?? '' }) }}>{distritosLaPaz.slice(1).map((distrito) => <option key={distrito}>{distrito}</option>)}</select></label><label>Institución asignada<select required value={formulario.entidad} onChange={(e) => setFormulario({ ...formulario, entidad: e.target.value })}><option value="">Selecciona institución</option>{entidadesDistrito.map((entidad) => <option key={entidad.id}>{entidad.nombre}</option>)}</select>{entidadesDistrito.length === 0 && <small className="ayuda-sin-relacion">No hay una relación distrito–institución confirmada.</small>}</label></div>
            <label>Categoría documental<select required value={formulario.tarea} onChange={(e) => setFormulario({ ...formulario, tarea: e.target.value })}><option value="">Selecciona categoría</option>{categoriasDocumentales.map((categoria) => <option key={categoria}>{categoria}</option>)}</select></label>
            <div className="formulario-doble"><label>Fecha límite<input required type="date" value={formulario.fechaLimite} onChange={(e) => setFormulario({ ...formulario, fechaLimite: e.target.value })} /></label><label>Perfil<select value={formulario.rol} onChange={(e) => setFormulario({ ...formulario, rol: e.target.value as UsuarioDistrito['rol'] })}><option value="ENCARGADO">Encargado distrital</option><option value="JEFE">Administrador</option></select></label></div>
            {formulario.id && <div className="acciones-usuario"><button type="button" className="boton-desactivar" onClick={() => { alAlternar(formulario.id); setFormulario(null) }}>{formulario.activo ? 'Desactivar acceso' : 'Reactivar acceso'}</button><button type="button" className="boton-eliminar-usuario" onClick={() => { alEliminar(formulario); setFormulario(null) }}>Eliminar asignación</button></div>}
            <button type="submit" className="boton-primario guardar-usuario"><Check size={15} /> Guardar asignación</button>
          </form>
        </div>
      )}
    </section>
  )
}
