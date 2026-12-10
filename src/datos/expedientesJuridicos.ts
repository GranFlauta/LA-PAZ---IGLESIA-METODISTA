import type { CategoriaDocumento, DocumentoJuridico, EntidadTerritorial, EstadoRevision } from '../tipos/modelosSistema'
import { entidadesLaPaz } from './territoriosBolivia'
import { inventarioInstitucionalLaPaz } from './inventarioInstitucional'

export const categoriasDocumentales: CategoriaDocumento[] = [
  'Escritura pública',
  'Folio real',
  'Certificado catastral',
  'Documentos privados',
  'Pago de impuestos',
  'Gravámenes',
]

const diasHastaLimite: Record<CategoriaDocumento, number | null> = {
  'Escritura pública': null,
  'Folio real': 3,
  'Certificado catastral': 9,
  'Documentos privados': null,
  'Pago de impuestos': -2,
  'Gravámenes': -5,
}

function fechaLimiteBolivia(dias: number | null) {
  if (dias === null) return null
  const fechaLocal = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/La_Paz',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
  const [anio, mes, dia] = fechaLocal.split('-').map(Number)
  const fecha = new Date(Date.UTC(anio, mes - 1, dia + dias))
  return `${fecha.getUTCFullYear()}-${String(fecha.getUTCMonth() + 1).padStart(2, '0')}-${String(fecha.getUTCDate()).padStart(2, '0')}`
}

function fechaSubida(diasAtras: number) {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() - diasAtras)
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/La_Paz' }).format(fecha) + 'T14:32:00-04:00'
}

function nombreResponsable(entidad: EntidadTerritorial) {
  if (entidad.ciudad === 'El Alto') return 'Pepe'
  if (entidad.id === 'hospital-metodista-la-paz') return 'David Rojas Mamani'
  return 'Ana Patricia Flores'
}

function estadoInicial(entidad: EntidadTerritorial, categoria: CategoriaDocumento, indice: number): EstadoRevision {
  if (entidad.id === 'hospital-metodista-la-paz' && categoria === 'Folio real') return 'aprobado'
  if (entidad.id === 'iglesia-16-julio' && categoria === 'Folio real') return 'pendiente-carga'
  if (categoria === 'Pago de impuestos' && indice % 3 === 0) return 'revision'
  if (categoria === 'Certificado catastral' && indice % 2 === 0) return 'observado'
  if (['Escritura pública', 'Documentos privados'].includes(categoria)) return 'aprobado'
  return indice % 2 === 0 ? 'revision' : 'aprobado'
}

function camposFolioReal(entidad: EntidadTerritorial): Record<string, string> {
  return {
    'Matrícula computarizada': '2.01.0.99.0048217',
    Titular: 'Iglesia Evangélica Metodista en Bolivia',
    Superficie: entidad.superficie === '—' ? '1.204,35 m²' : entidad.superficie,
    'Fecha de registro': '14 de mayo de 2018',
    Gravámenes: 'Sin gravámenes registrados en este ejemplo',
    'Datos del ejemplo': 'Transcripción y extracción precargadas para demostración',
  }
}

export function crearExpedientes(entidades: EntidadTerritorial[]): DocumentoJuridico[] {
  return entidades.flatMap((entidad, indiceEntidad) => categoriasDocumentales.map((categoria, indiceCategoria) => {
    const esFolioDeMuestra = entidad.id === 'hospital-metodista-la-paz' && categoria === 'Folio real'
    const fechaTope = fechaLimiteBolivia(diasHastaLimite[categoria])
    const estadoRevision = estadoInicial(entidad, categoria, indiceEntidad)
    const entregado = estadoRevision === 'aprobado' || estadoRevision === 'revision' || estadoRevision === 'observado'
    const fecha = esFolioDeMuestra ? '2026-12-05T14:32:00-04:00' : entregado ? fechaSubida(indiceCategoria + indiceEntidad + 1) : null
    const nombreArchivo = esFolioDeMuestra ? 'folio-real-ejemplo.pdf' : entregado ? `${categoria.toLocaleLowerCase('es').replace(/ /g, '-')}-${entidad.id}.pdf` : null
    return {
      id: `${entidad.id}-${indiceCategoria + 1}`,
      nombre: categoria,
      tipo: categoria,
      entidadId: entidad.id,
      estadoRevision,
      fechaLimite: fechaTope,
      fechaSubida: fecha,
      responsable: nombreResponsable(entidad),
      detalle: esFolioDeMuestra ? 'Ejemplo de referencia: original y campos extraídos coinciden.' : `Expediente de ${entidad.nombre}`,
      archivo: nombreArchivo,
      version: esFolioDeMuestra ? 'v.01' : entregado ? 'v.01' : '—',
      esEjemplo: esFolioDeMuestra,
      observacion: estadoRevision === 'observado' ? 'Verificar que la superficie coincida con la última actualización catastral.' : undefined,
      datosExtraidos: esFolioDeMuestra ? camposFolioReal(entidad) : undefined,
    }
  }))
}

export const documentosIniciales = crearExpedientes([...entidadesLaPaz, ...inventarioInstitucionalLaPaz])
