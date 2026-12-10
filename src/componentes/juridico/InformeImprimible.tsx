import { Printer, ShieldCheck } from 'lucide-react'
import { calcularEstadoEntrega, etiquetaEstadoEntrega, etiquetaEstadoRevision } from '../../datos/estadosDocumentales'
import type { DocumentoJuridico, EntidadTerritorial } from '../../tipos/modelosSistema'

interface Props {
  documento: DocumentoJuridico
  entidad: EntidadTerritorial
}

export function InformeImprimible({ documento, entidad }: Props) {
  const campos = documento.datosExtraidos ?? {}
  const estadoEntrega = calcularEstadoEntrega(documento)
  const fechaGeneracion = new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', day: '2-digit', month: 'long', year: 'numeric' }).format(new Date())
  return (
    <div className="columna-informe">
      <div className="informe-acciones"><span><i /> VISTA DE IMPRESIÓN · {fechaGeneracion.toLocaleUpperCase('es')}</span><button onClick={() => window.print()}><Printer size={15} /> Imprimir informe revisado</button></div>
      <article className="hoja-informe">
        <div className="informe-membrete">
          <div className="mini-emblema"><span>✝</span><i>⌁</i></div>
          <div><strong>IGLESIA EVANGÉLICA METODISTA</strong><span>EN BOLIVIA · OFICINA NACIONAL</span></div>
          <span className="informe-nro">INFORME<br /><b>EXPEDIENTE IEMB</b></span>
        </div>
        <div className="informe-regla" />
        <p className="informe-lugar">La Paz, {fechaGeneracion}</p>
        <p className="informe-destino">A: <strong>Administración Nacional IEMB</strong><br />REF.: <strong>ANÁLISIS DOCUMENTAL — {documento.nombre.toLocaleUpperCase('es')}</strong></p>
        <p className="informe-parrafo">Se presenta el estado de custodia documental para la institución registrada en el inventario patrimonial:</p>
        <div className="informe-datos">
          <div><span>INMUEBLE</span><strong>{entidad.nombre}</strong></div>
          <div><span>CIUDAD / UBICACIÓN</span><strong>{entidad.ciudad} · {entidad.direccion}</strong></div>
          <div><span>SUPERFICIE</span><strong>{entidad.superficie}</strong></div>
          <div><span>DISTRITO ECLESIÁSTICO</span><strong>{entidad.distritoEclesiastico ?? 'Pendiente de relación'}</strong></div>
          <div><span>CATEGORÍA / VERSIÓN</span><strong>{documento.nombre} · {documento.version}</strong></div>
          <div><span>PLAZO DE ENTREGA</span><strong>{documento.fechaLimite ? new Date(`${documento.fechaLimite}T12:00:00-04:00`).toLocaleDateString('es-BO', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'America/La_Paz' }) : 'Sin plazo asignado'}</strong></div>
          <div><span>FECHA / HORA DE SUBIDA</span><strong>{documento.fechaSubida ? new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(documento.fechaSubida)) : 'Sin archivo entregado'}</strong></div>
          <div><span>RESPONSABLE</span><strong>{documento.responsable}</strong></div>
          <div><span>ESTADOS INDEPENDIENTES</span><strong>{etiquetaEstadoEntrega[estadoEntrega]} · {etiquetaEstadoRevision[documento.estadoRevision]}</strong></div>
        </div>
        <div className={`riesgo-informe ${documento.esEjemplo ? 'riesgo-revision' : 'riesgo-vigente'}`}>
          <div><ShieldCheck size={17} /><strong>{documento.esEjemplo ? 'EXTRACCIÓN SIMULADA · REVISIÓN HUMANA' : 'LECTURA AUTOMATIZADA PENDIENTE'}</strong><span>{documento.esEjemplo ? 'Campos precargados de un ejemplo didáctico' : 'No se atribuyen resultados OCR a archivos cargados por usuarios'}</span></div>
          {documento.esEjemplo ? <div className="informe-campos">{Object.entries(campos).filter(([nombre]) => nombre !== 'Datos del ejemplo').map(([nombre, valor]) => <p key={nombre}><strong>{nombre}:</strong> {valor}</p>)}</div> : <p>El archivo original se conserva. La extracción requiere conectar un motor OCR; cualquier dato debe confirmarse manualmente.</p>}
        </div>
        <p className="informe-cierre">Este informe es un apoyo de seguimiento documental y no acredita titularidad, límites eclesiásticos, coordenadas ni vigencia jurídica. Toda interpretación requiere validación profesional.</p>
        <div className="firma-informe"><div className="sello-documento"><span>✝</span><strong>IEMB</strong><small>DOCUMENTO<br />VERIFICADO</small></div><div><span>________________________________</span><strong>Oficina Jurídica y Patrimonial</strong><small>Iglesia Evangélica Metodista en Bolivia</small></div></div>
        <div className="informe-pie"><span>SGD-IEMB · {documento.nombre} · {documento.version}</span><span>Emitido {fechaGeneracion} BOT · Datos de demostración</span></div>
      </article>
    </div>
  )
}
