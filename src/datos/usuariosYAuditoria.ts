import type { EventoAuditoria, UsuarioDistrito } from '../tipos/modelosSistema'

export const usuariosIniciales: UsuarioDistrito[] = [
  { id: 'u-01', nombre: 'Pepe', correo: 'pepe@iemb.org.bo', rol: 'ENCARGADO', distrito: 'El Alto', entidad: 'Iglesia Metodista N.º 2', tarea: 'Folio real', fechaLimite: '2026-12-10', activo: true },
  { id: 'u-02', nombre: 'David Rojas Mamani', correo: 'drojas@iemb.org.bo', rol: 'ENCARGADO', distrito: 'Pendiente de relación', entidad: 'Iglesia Metodista Central', tarea: 'Certificado catastral', fechaLimite: '2026-12-19', activo: true },
  { id: 'u-03', nombre: 'Ana Patricia Flores', correo: 'aflores@iemb.org.bo', rol: 'ENCARGADO', distrito: 'El Alto', entidad: 'Colegio / Predio Metodista N.º 4', tarea: 'Pago de impuestos', fechaLimite: '2026-12-22', activo: true },
]

export const auditoriaInicial: EventoAuditoria[] = [
  { id: 'a-01', usuario: 'Pepe', rol: 'ENCARGADO', accion: 'SUBIÓ', detalle: 'Folio real · Iglesia Metodista N.º 2', fecha: '06 dic 2026', hora: '16:42:08', hash: 'sha256: a83f9c2e…4d71', estado: 'v.02 → v.03' },
  { id: 'a-02', usuario: 'Sistema OCR / Transformers', rol: 'JEFE', accion: 'VALIDÓ OCR', detalle: 'Extracción de matrícula, titular y gravámenes', fecha: '06 dic 2026', hora: '16:43:15', hash: 'sha256: b6201d94…a20c', estado: 'Precisión 96,8 %' },
  { id: 'a-03', usuario: 'Samuel Arce Villarroel', rol: 'JEFE', accion: 'ASIGNÓ TAREA', detalle: 'Certificado Alodial · Distrito El Alto Norte', fecha: '05 dic 2026', hora: '10:18:42', hash: 'sha256: d1a79f10…c618', estado: 'Pendiente · 10 dic' },
]
