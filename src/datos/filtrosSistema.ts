import type { DocumentoJuridico, EntidadTerritorial, UsuarioDistrito } from '../tipos/modelosSistema'
import { categoriasDocumentales } from './expedientesJuridicos'

export interface FiltrosSistema {
  desde: string
  hasta: string
  tipoDocumento: string
  departamento: string
  ciudad: string
  institucionId: string
  tipoInstitucion: string
  responsable: string
  distrito: string
}

export const filtrosSistemaVacios: FiltrosSistema = {
  desde: '',
  hasta: '',
  tipoDocumento: '',
  departamento: '',
  ciudad: '',
  institucionId: '',
  tipoInstitucion: '',
  responsable: '',
  distrito: '',
}

export function tipoInstitucionParaFiltro(entidad: EntidadTerritorial): string {
  if (entidad.categoria === 'Salud') {
    return /hospital/i.test(entidad.nombre) ? 'Hospital' : 'Puesto sanitario'
  }
  return entidad.categoria
}

export function departamentoDe(entidad: EntidadTerritorial): string {
  return ['La Paz', 'El Alto'].includes(entidad.ciudad) ? 'La Paz' : ''
}

function coincideEntidad(entidad: EntidadTerritorial, filtros: FiltrosSistema): boolean {
  return (!filtros.departamento || departamentoDe(entidad) === filtros.departamento)
    && (!filtros.ciudad || entidad.ciudad === filtros.ciudad)
    && (!filtros.institucionId || entidad.id === filtros.institucionId)
    && (!filtros.tipoInstitucion || tipoInstitucionParaFiltro(entidad) === filtros.tipoInstitucion)
    && (!filtros.distrito || entidad.distritoEclesiastico === filtros.distrito)
}

function coincideDocumento(documento: DocumentoJuridico, filtros: FiltrosSistema): boolean {
  if (filtros.tipoDocumento && filtros.tipoDocumento !== 'Informes' && documento.nombre !== filtros.tipoDocumento) return false
  if (filtros.tipoDocumento === 'Informes') return false
  if (filtros.responsable && documento.responsable !== filtros.responsable) return false

  const fecha = documento.fechaSubida?.slice(0, 10) ?? documento.fechaLimite ?? ''
  if (filtros.desde && (!fecha || fecha < filtros.desde)) return false
  if (filtros.hasta && (!fecha || fecha > filtros.hasta)) return false
  return true
}

function coincideTexto(texto: string, consulta: string): boolean {
  return !consulta || texto.toLocaleLowerCase('es').includes(consulta.trim().toLocaleLowerCase('es'))
}

function filtrosRequierenDocumento(filtros: FiltrosSistema): boolean {
  return Boolean(filtros.desde || filtros.hasta || filtros.tipoDocumento || filtros.responsable)
}

export function buscarEntidades(
  entidades: EntidadTerritorial[],
  documentos: DocumentoJuridico[],
  filtros: FiltrosSistema,
  consulta: string,
): EntidadTerritorial[] {
  const requierenDocumento = filtrosRequierenDocumento(filtros)
  return entidades.filter((entidad) => {
    if (!coincideEntidad(entidad, filtros)) return false
    const coincideNombre = coincideTexto(`${entidad.nombre} ${entidad.ciudad} ${entidad.categoria} ${entidad.distritoEclesiastico ?? ''}`, consulta)
    if (requierenDocumento && !documentos.some((documento) => documento.entidadId === entidad.id && coincideDocumento(documento, filtros))) return false
    return coincideNombre
  })
}

export function buscarDocumentos(
  documentos: DocumentoJuridico[],
  entidadesPorId: Map<string, EntidadTerritorial>,
  filtros: FiltrosSistema,
  consulta: string,
): DocumentoJuridico[] {
  return documentos.filter((documento) => {
    const entidad = entidadesPorId.get(documento.entidadId)
    if (!entidad || !coincideEntidad(entidad, filtros) || !coincideDocumento(documento, filtros)) return false
    return coincideTexto(`${documento.nombre} ${documento.responsable} ${entidad.nombre} ${entidad.ciudad} ${entidad.categoria}`, consulta)
  })
}

export function etiquetasFiltro(filtros: FiltrosSistema, usuarios: UsuarioDistrito[], entidades: EntidadTerritorial[]): string[] {
  const etiquetas: string[] = []
  if (filtros.desde) etiquetas.push(`Desde ${filtros.desde}`)
  if (filtros.hasta) etiquetas.push(`Hasta ${filtros.hasta}`)
  if (filtros.tipoDocumento) etiquetas.push(filtros.tipoDocumento)
  if (filtros.departamento) etiquetas.push(`Departamento: ${filtros.departamento}`)
  if (filtros.ciudad) etiquetas.push(`Ciudad: ${filtros.ciudad}`)
  if (filtros.institucionId) etiquetas.push(entidades.find((entidad) => entidad.id === filtros.institucionId)?.nombre ?? 'Institución')
  if (filtros.tipoInstitucion) etiquetas.push(filtros.tipoInstitucion)
  if (filtros.responsable) etiquetas.push(usuarios.find((usuario) => usuario.nombre === filtros.responsable)?.nombre ?? filtros.responsable)
  if (filtros.distrito) etiquetas.push(filtros.distrito)
  return etiquetas
}

export const tiposDocumentoFiltro = [...categoriasDocumentales, 'Informes']
export const tiposInstitucionFiltro = ['Hospital', 'Colegio', 'Iglesia', 'Hotel', 'Puesto sanitario']
