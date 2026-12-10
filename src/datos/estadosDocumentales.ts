import type { DocumentoJuridico, EstadoEntrega } from '../tipos/modelosSistema'

export function calcularEstadoEntrega(documento: DocumentoJuridico, ahora = new Date()): EstadoEntrega {
  if (!documento.fechaLimite) return 'sin-plazo'

  const vencimiento = new Date(`${documento.fechaLimite}T23:59:59-04:00`).getTime()
  if (documento.fechaSubida) {
    return new Date(documento.fechaSubida).getTime() <= vencimiento ? 'a-tiempo' : 'vencido'
  }

  if (ahora.getTime() > vencimiento) return 'vencido'
  return 'proximo'
}

export const etiquetaEstadoEntrega: Record<EstadoEntrega, string> = {
  vencido: 'Vencido',
  proximo: 'Próximo a vencer',
  'a-tiempo': 'Entregado a tiempo',
  'sin-plazo': 'Sin plazo',
}

export const etiquetaEstadoRevision = {
  'pendiente-carga': 'Pendiente de carga',
  revision: 'En revisión',
  observado: 'Observado',
  aprobado: 'Aprobado',
} as const
