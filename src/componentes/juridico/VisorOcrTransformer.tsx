import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, Check, ChevronRight, FileImage, History, Printer, ScanLine, ShieldAlert, Sparkles, X } from 'lucide-react'
import { leerArchivoLocal } from '../../datos/almacenArchivos'
import type { DocumentoJuridico, EntidadTerritorial } from '../../tipos/modelosSistema'
import { InformeImprimible } from './InformeImprimible'

interface Props {
  documento: DocumentoJuridico
  entidad: EntidadTerritorial
  alCerrar: () => void
  alGuardarCorrecciones: (campos: Record<string, string>) => void
  alObservar: (nota: string) => void
  alAprobar: () => void
  alRetirarArchivo: () => void
  puedeRevisar: boolean
}

const nombresCampos = [
  'Matrícula computarizada',
  'Titular',
  'Superficie',
  'Fecha de registro',
  'Gravámenes',
]

const textoEjemplo = [
  'ESTADO PLURINACIONAL DE BOLIVIA',
  'DERECHOS REALES · REGISTRO DE PROPIEDAD INMUEBLE',
  'FOLIO REAL',
  'MATRÍCULA COMPUTARIZADA: 2.01.0.99.0048217',
  'TITULAR: IGLESIA EVANGÉLICA METODISTA EN BOLIVIA',
  'SUPERFICIE: 1.204,35 m²',
  'FECHA DE REGISTRO: 14 de mayo de 2018',
  'GRAVÁMENES: Sin gravámenes registrados en este ejemplo.',
].join('\n')

export function VisorOcrTransformer({ documento, entidad, alCerrar, alGuardarCorrecciones, alObservar, alAprobar, alRetirarArchivo, puedeRevisar }: Props) {
  const [analizado, setAnalizado] = useState(false)
  const [pestanaDatos, setPestanaDatos] = useState<'transcripcion' | 'campos'>('campos')
  const [vistaMovil, setVistaMovil] = useState<'original' | 'lectura' | 'informe'>('original')
  const [campos, setCampos] = useState<Record<string, string>>(documento.datosExtraidos ?? {})
  const [nota, setNota] = useState('')
  const [archivoLocal, setArchivoLocal] = useState<File | null>(null)
  const [urlArchivo, setUrlArchivo] = useState('')
  const [errorArchivo, setErrorArchivo] = useState('')

  useEffect(() => {
    let vigente = true
    if (!documento.archivoClave) {
      setArchivoLocal(null)
      return
    }
    leerArchivoLocal(documento.archivoClave).then((archivo) => {
      if (vigente) setArchivoLocal(archivo)
    }).catch((error: unknown) => {
      if (vigente) setErrorArchivo(error instanceof Error ? error.message : 'No se pudo abrir el archivo local.')
    })
    return () => { vigente = false }
  }, [documento.archivoClave])

  useEffect(() => {
    setCampos(documento.datosExtraidos ?? {})
  }, [documento.id, documento.datosExtraidos])

  useEffect(() => {
    if (!archivoLocal) {
      setUrlArchivo('')
      return
    }
    const url = URL.createObjectURL(archivoLocal)
    setUrlArchivo(url)
    return () => URL.revokeObjectURL(url)
  }, [archivoLocal])

  const hayExtraccion = documento.esEjemplo && Object.keys(campos).length > 0
  const esImagen = archivoLocal?.type.startsWith('image/') ?? false
  const versionesAnteriores = (documento.historialArchivos ?? []).filter((archivo) => archivo.clave !== documento.archivoClave)

  function guardarCorrecciones() {
    alGuardarCorrecciones(campos)
  }

  function imprimirOriginal() {
    document.body.classList.add('impresion-original')
    window.addEventListener('afterprint', () => document.body.classList.remove('impresion-original'), { once: true })
    window.print()
  }

  return (
    <AnimatePresence>
      <motion.div className="cortina-modal modal-ocr-cortina" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(evento) => evento.target === evento.currentTarget && alCerrar()}>
        <motion.section className="modal-ocr" initial={{ opacity: 0, scale: 0.97, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} aria-label={`Revisión del documento ${documento.nombre}`}>
          <header className="ocr-cabecera">
            <div className="ocr-marca"><span><ScanLine size={17} /></span><div><strong>Revisión documental</strong><small>{documento.nombre} · {documento.version}</small></div></div>
            <div className="ocr-archivo"><span className="punto-archivo" />{documento.archivo ?? 'Sin archivo entregado'}<span>{documento.esEjemplo ? 'EJEMPLO' : 'OCR PENDIENTE'}</span></div>
            <button className="boton-icono" onClick={alCerrar} aria-label="Cerrar visor"><X size={19} /></button>
          </header>
          <div className="ocr-contenido">
            <nav className="ocr-pestanas-movil" aria-label="Secciones de revisión documental">
              <button className={vistaMovil === 'original' ? 'activa' : ''} onClick={() => setVistaMovil('original')}><FileImage size={19} /><span>Original</span></button>
              <button className={vistaMovil === 'lectura' ? 'activa' : ''} onClick={() => setVistaMovil('lectura')}><ScanLine size={19} /><span>Lectura y datos</span></button>
              <button className={vistaMovil === 'informe' ? 'activa' : ''} onClick={() => setVistaMovil('informe')}><Printer size={19} /><span>Informe</span></button>
            </nav>
            <section className={`ocr-original ${vistaMovil === 'original' ? 'ocr-vista-movil-activa' : ''}`}>
              <div className="subtitulo-visor"><strong>Documento original</strong><span className="etiqueta-escaneo">{documento.esEjemplo ? 'EJEMPLO SIMULADO' : 'ARCHIVO ENTREGADO'}</span></div>
              <div className="marco-escaneo">
                {urlArchivo && esImagen ? <img className="original-subido" src={urlArchivo} alt={`Original de ${documento.nombre}`} /> :
                  urlArchivo && archivoLocal?.type === 'application/pdf' ? <iframe className="original-pdf" src={urlArchivo} title={`Original PDF de ${documento.nombre}`} /> :
                    documento.esEjemplo ? <div className="papel-escaneado">
                      <div className="papel-encabezado"><span>ESTADO PLURINACIONAL DE BOLIVIA</span><strong>DERECHOS REALES</strong><i>REGISTRO DE PROPIEDAD INMUEBLE</i></div>
                      <div className="papel-sello">D<br />R<br />R</div>
                      <h3>{documento.nombre.toLocaleUpperCase('es')}</h3>
                      <p>Asiento de propiedad del inmueble: {entidad.nombre}</p>
                      <div className="texto-legal">
                        {nombresCampos.map((nombre) => <span key={nombre}>{nombre.toLocaleUpperCase('es')}: <mark>{campos[nombre] ?? '—'}</mark></span>)}
                      </div>
                      <div className="firma-escaneo"><span>______________________</span><small>REGISTRO DEMOSTRATIVO · DATOS SIMULADOS</small></div>
                      <div className="codigo-barras">||| || ||| || || ||| ||| || ||| ||</div>
                    </div> :
                    <div className="original-pendiente"><FileImage size={28} /><strong>{errorArchivo || (documento.archivo ? 'Abriendo archivo guardado…' : 'Aún no hay un archivo en esta categoría')}</strong><span>Cuando se suba una imagen o PDF, aparecerá aquí sin atribuirle datos OCR ficticios.</span></div>}
                {documento.esEjemplo && !analizado && <div className="barrido-laser"><span /></div>}
                <div className="etiqueta-ocr"><ScanLine size={12} /> {documento.esEjemplo ? 'PROCESAMIENTO DE EJEMPLO SIMULADO' : 'EXTRACCIÓN PENDIENTE · SIN MOTOR OCR'}</div>
              </div>
              <button className="boton-analisis" onClick={() => documento.esEjemplo && setAnalizado((actual) => !actual)} disabled={!documento.esEjemplo}><Activity size={15} /> {documento.esEjemplo ? analizado ? 'Reiniciar barrido visual' : 'Mostrar barrido de demostración' : 'OCR no conectado · original conservado'} <ChevronRight size={15} /></button>
              {(documento.archivo || documento.esEjemplo) && <button className="boton-imprimir-original" onClick={imprimirOriginal}><Printer size={14} /> Imprimir original por separado</button>}
              {documento.archivo && <button className="boton-retirar-archivo" onClick={alRetirarArchivo} disabled={!puedeRevisar}>Retirar versión actual · conservar historial</button>}
              {!!versionesAnteriores.length && <div className="historial-versiones">
                <strong><History size={14} /> Versiones anteriores</strong>
                {versionesAnteriores.slice().reverse().map((archivo) => <div key={archivo.clave}><span>{archivo.version} · {archivo.nombre}</span><small>{new Intl.DateTimeFormat('es-BO', { timeZone: 'America/La_Paz', dateStyle: 'medium', timeStyle: 'short' }).format(new Date(archivo.fechaSubida))}{archivo.retirado ? ' · Retirado' : ''}</small></div>)}
              </div>}
            </section>
            <section className={`ocr-extraccion ${vistaMovil === 'lectura' ? 'ocr-vista-movil-activa' : ''}`}>
              <div className="subtitulo-visor"><strong>Lectura y datos</strong><span className={hayExtraccion ? 'confianza-ner' : 'confianza-pendiente'}>{hayExtraccion ? <><Sparkles size={12} /> SIMULACIÓN</> : 'PENDIENTE'}</span></div>
              <div className={`pipeline-transformer ${hayExtraccion ? '' : 'pipeline-pendiente'}`}><span className="pipeline-icono"><Activity size={15} /></span><div><strong>{hayExtraccion ? 'Transformers · NER Jurídico' : 'Motor OCR / Transformers no conectado'}</strong><small>{hayExtraccion ? 'Ejemplo precargado · campos editables' : 'El archivo original no se interpreta ni se inventan resultados'}</small></div></div>
              <div className="pestanas-ocr"><button className={pestanaDatos === 'transcripcion' ? 'activa' : ''} onClick={() => setPestanaDatos('transcripcion')}>Transcripción</button><button className={pestanaDatos === 'campos' ? 'activa' : ''} onClick={() => setPestanaDatos('campos')}>Datos extraídos</button></div>
              {pestanaDatos === 'transcripcion' ? <pre className="transcripcion-ocr">{documento.esEjemplo ? textoEjemplo : 'Pendiente de extracción. El contenido original se conserva y requiere lectura o revisión manual.'}</pre> :
                hayExtraccion ? <div className="campos-extraidos">
                  {Object.entries(campos).filter(([nombre]) => nombre !== 'Datos del ejemplo').map(([nombre, valor]) => <label className="campo-extraido-editable" key={nombre}><span>{nombre}</span><input value={valor} onChange={(evento) => setCampos((actuales) => ({ ...actuales, [nombre]: evento.target.value }))} /></label>)}
                  {campos.Gravámenes?.toLocaleLowerCase('es').includes('gravamen') && <p className="aviso-campo-legal"><ShieldAlert size={13} /> Revisar vigencia del certificado directamente en Derechos Reales.</p>}
                </div> : <div className="extraccion-pendiente"><Activity size={20} /><strong>Pendiente de extracción</strong><span>La muestra de referencia es independiente del archivo que acabas de entregar.</span></div>}
              {hayExtraccion && puedeRevisar && <button className="boton-guardar-correccion" onClick={guardarCorrecciones}><Check size={14} /> Guardar correcciones revisadas</button>}
              {!documento.esEjemplo && documento.archivo && <p className="nota-ocr-manual">Archivo recibido. La extracción de esta carga no está disponible hasta conectar un motor OCR.</p>}
              {puedeRevisar && <div className="acciones-revision">
                <label>Observación para el encargado<textarea value={nota} onChange={(evento) => setNota(evento.target.value)} placeholder="Indica qué dato debe corregirse…" /></label>
                <div><button className="boton-observar" onClick={() => alObservar(nota || 'Se requiere una revisión adicional del documento.')} disabled={!documento.archivo}>Solicitar corrección</button><button className="boton-aprobar" onClick={alAprobar} disabled={!documento.archivo}><Check size={14} /> Aprobar entrega</button></div>
              </div>}
            </section>
            <div className={`ocr-informe ${vistaMovil === 'informe' ? 'ocr-vista-movil-activa' : ''}`}>
              <InformeImprimible documento={documento} entidad={entidad} />
            </div>
          </div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}
