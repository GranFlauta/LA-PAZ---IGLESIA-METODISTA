export type Atmosfera = 'auto' | 'dia' | 'tarde' | 'noche'
export type TonoAtmosfera = Exclude<Atmosfera, 'auto'>
export type RolUsuario = 'JEFE' | 'ENCARGADO'
export type PaginaSistema = 'inicio' | 'territorio' | 'expedientes' | 'trazabilidad' | 'usuarios' | 'informes' | 'estadisticas' | 'perfil'
export type EstadoEntrega = 'vencido' | 'proximo' | 'a-tiempo' | 'sin-plazo'
export type EstadoRevision = 'pendiente-carga' | 'revision' | 'observado' | 'aprobado'
export type CategoriaDocumento =
  | 'Escritura pública'
  | 'Folio real'
  | 'Certificado catastral'
  | 'Documentos privados'
  | 'Pago de impuestos'
  | 'Gravámenes'
export type AccionAuditoria =
  | 'SUBIÓ'
  | 'REEMPLAZÓ VERSIÓN'
  | 'RETIRÓ ARCHIVO'
  | 'CORRIGIÓ'
  | 'OBSERVÓ'
  | 'APROBÓ'
  | 'ELIMINÓ'
  | 'VALIDÓ OCR'
  | 'ASIGNÓ TAREA'

export type CategoriaEntidad =
  | 'Iglesia'
  | 'Colegio'
  | 'Salud'
  | 'Servicio social'
  | 'Edificio'
  | 'Hotel'
  | 'Avanzada'
  | 'Punto de predicación'
  | 'Predio'
  | 'Otra institución'

export interface ArchivoVersion {
  nombre: string
  clave: string
  version: string
  fechaSubida: string
  retirado?: boolean
}

export interface EntidadTerritorial {
  id: string
  nombre: string
  distrito: string
  categoria: CategoriaEntidad
  direccion: string
  ciudad: 'La Paz' | 'El Alto' | string
  localidad?: string
  latitud?: number
  longitud?: number
  superficie: string
  distritoEclesiastico?: string | null
  grupoLamina?: string
  fuente?: string
  caracterDato?: 'inventario-2024' | 'simulado'
  ubicacionAproximada?: boolean
  verificarGrafia?: boolean
}

export interface DocumentoJuridico {
  id: string
  nombre: CategoriaDocumento
  tipo: string
  estadoEntrega?: EstadoEntrega
  estadoRevision: EstadoRevision
  fechaLimite: string | null
  fechaSubida: string | null
  responsable: string
  entidadId: string
  detalle: string
  archivo: string | null
  version: string
  esEjemplo: boolean
  archivoClave?: string
  historialArchivos?: ArchivoVersion[]
  observacion?: string
  datosExtraidos?: Record<string, string>
}

export interface EventoAuditoria {
  id: string
  institucionId?: string
  documentoId?: string
  usuario: string
  rol: RolUsuario
  accion: AccionAuditoria
  detalle: string
  fecha: string
  hora: string
  hash: string
  estado: string
  version?: string
}

export interface UsuarioDistrito {
  id: string
  nombre: string
  correo: string
  rol: RolUsuario
  distrito: string
  entidad: string
  tarea: string
  fechaLimite: string
  activo: boolean
}
