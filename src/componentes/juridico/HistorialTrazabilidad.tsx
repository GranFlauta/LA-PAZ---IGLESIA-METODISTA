import { useMemo, useState } from 'react'
import { ArrowDownToLine, FileClock, Fingerprint, ShieldCheck } from 'lucide-react'
import type { EventoAuditoria } from '../../tipos/modelosSistema'

interface Props { eventos: EventoAuditoria[] }

const colorAccion: Record<EventoAuditoria['accion'], string> = {
  'SUBIÓ': 'auditoria-subio',
  'REEMPLAZÓ VERSIÓN': 'auditoria-version',
  'RETIRÓ ARCHIVO': 'auditoria-elimino',
  'CORRIGIÓ': 'auditoria-ocr',
  'OBSERVÓ': 'auditoria-version',
  'APROBÓ': 'auditoria-subio',
  'ELIMINÓ': 'auditoria-elimino',
  'VALIDÓ OCR': 'auditoria-ocr',
  'ASIGNÓ TAREA': 'auditoria-asigno',
}

export function HistorialTrazabilidad({ eventos }: Props) {
  const [buscar, setBuscar] = useState('')
  const [rol, setRol] = useState('')
  const [accion, setAccion] = useState('')
  const eventosFiltrados = useMemo(() => eventos.filter((evento) => {
    const texto = `${evento.detalle} ${evento.usuario} ${evento.estado}`.toLocaleLowerCase('es')
    return (!buscar || texto.includes(buscar.toLocaleLowerCase('es')))
      && (!rol || evento.rol === rol)
      && (!accion || evento.accion === accion)
  }), [eventos, buscar, rol, accion])

  function exportar() {
    const contenido = [
      ['Acción', 'Institución / documento', 'Usuario', 'Rol', 'Fecha', 'Hora BOT', 'Versión / estado', 'ID de demostración'],
      ...eventosFiltrados.map((evento) => [evento.accion, evento.detalle, evento.usuario, evento.rol, evento.fecha, evento.hora, evento.estado, evento.hash]),
    ].map((fila) => fila.map((celda) => `"${celda.replace(/"/g, '""')}"`).join(',')).join('\n')
    const enlace = document.createElement('a')
    enlace.href = URL.createObjectURL(new Blob([`\uFEFF${contenido}`], { type: 'text/csv;charset=utf-8' }))
    enlace.download = 'trazabilidad-iemb.csv'
    enlace.click()
    URL.revokeObjectURL(enlace.href)
  }

  return (
    <section className="panel-secundario">
      <div className="panel-secundario-cabecera"><div><span className="etiqueta-seccion">HISTORIAL DE MOVIMIENTOS</span><h2>Auditoría y trazabilidad</h2><p>Asignaciones, entregas, correcciones y revisiones con fecha y hora de Bolivia.</p></div><button className="boton-exportar" onClick={exportar}><ArrowDownToLine size={14} /> Exportar CSV</button></div>
      <div className="resumen-auditoria">
        <div><span><FileClock size={15} /></span><div><strong>{eventosFiltrados.length} eventos</strong><small>Coinciden con los filtros</small></div></div>
        <div><span><Fingerprint size={15} /></span><div><strong>ID de evento</strong><small>Identificador de demostración</small></div></div>
        <div><span><ShieldCheck size={15} /></span><div><strong>Historial local</strong><small>Persistido en este navegador</small></div></div>
      </div>
      <div className="filtros-auditoria"><input value={buscar} onChange={(e) => setBuscar(e.target.value)} placeholder="Buscar institución, usuario o versión" /><select value={rol} onChange={(e) => setRol(e.target.value)}><option value="">Todos los roles</option><option value="JEFE">Jefe</option><option value="ENCARGADO">Encargado</option></select><select value={accion} onChange={(e) => setAccion(e.target.value)}><option value="">Todas las acciones</option>{Object.keys(colorAccion).map((opcion) => <option key={opcion}>{opcion}</option>)}</select></div>
      <div className="tabla-auditoria">
        <div className="fila-auditoria fila-auditoria-titulos"><span>EVENTO / DOCUMENTO</span><span>USUARIO Y ROL</span><span>FECHA Y HORA</span><span>ESTADO / HUELLA DIGITAL</span></div>
        {eventosFiltrados.map((evento) => (
          <div className="fila-auditoria" key={evento.id}>
            <div className="auditoria-accion"><span className={`accion-auditoria ${colorAccion[evento.accion]}`}>{evento.accion}</span><strong>{evento.detalle}</strong></div>
            <div className="auditoria-usuario"><span className="avatar-auditoria">{evento.usuario.slice(0, 1)}</span><div><strong>{evento.usuario}</strong><small>{evento.rol === 'JEFE' ? 'Administrador' : 'Encargado distrital'}</small></div></div>
            <div className="auditoria-fecha"><strong>{evento.fecha}</strong><small>{evento.hora} BOT</small></div>
            <div className="auditoria-hash"><strong>{evento.estado}</strong><small>id-demo: {evento.hash.replace(/^sha256:\s*/, '')}</small></div>
          </div>
        ))}
        {eventosFiltrados.length === 0 && <p className="sin-resultados">No hay eventos con esos filtros.</p>}
      </div>
    </section>
  )
}
