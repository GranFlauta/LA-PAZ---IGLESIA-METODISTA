import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, FileImage, FileText, RotateCcw, X } from 'lucide-react'
import { MarcaAnimadaMetodista } from '../administracion/MarcaAnimadaMetodista'
import type { DocumentoJuridico, EntidadTerritorial } from '../../tipos/modelosSistema'

interface Props {
  documento: DocumentoJuridico
  entidad: EntidadTerritorial
  archivo: File
  alConfirmar: () => void
  alCancelar: () => void
}

export function ConfirmarEntrega({ documento, entidad, archivo, alConfirmar, alCancelar }: Props) {
  const [vistaPrevia, setVistaPrevia] = useState('')

  useEffect(() => {
    if (!archivo.type.startsWith('image/') && archivo.type !== 'application/pdf') return
    const url = URL.createObjectURL(archivo)
    setVistaPrevia(url)
    return () => URL.revokeObjectURL(url)
  }, [archivo])

  const esImagen = archivo.type.startsWith('image/')
  return (
    <AnimatePresence>
      <motion.div className="cortina-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(evento) => evento.target === evento.currentTarget && alCancelar()}>
        <motion.section className="modal-entrega" initial={{ opacity: 0, y: 12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} aria-labelledby="titulo-confirmar-entrega">
          <header className="entrega-cabecera"><MarcaAnimadaMetodista clase="marca-carga-entrega" /><div><h2 id="titulo-confirmar-entrega">Confirma la entrega</h2><p>Revisa el archivo antes de registrarlo en el expediente.</p></div><button className="boton-icono" onClick={alCancelar} aria-label="Cancelar entrega"><X size={18} /></button></header>
          <div className="entrega-resumen"><span>INSTITUCIÓN</span><strong>{entidad.nombre}</strong><span>CATEGORÍA DOCUMENTAL</span><strong>{documento.nombre}</strong><span>RESPONSABLE</span><strong>{documento.responsable}</strong></div>
          <div className="entrega-vista-previa">
            {vistaPrevia && esImagen ? <img src={vistaPrevia} alt="Vista previa del documento que se va a entregar" /> :
              vistaPrevia && archivo.type === 'application/pdf' ? <iframe src={vistaPrevia} title="Vista previa del PDF" /> :
                <div className="entrega-sin-vista"><FileText size={28} /><span>Vista previa no disponible</span><small>El archivo quedará guardado para su revisión.</small></div>}
          </div>
          <div className="entrega-archivo"><span className="archivo-tipo">{esImagen ? <FileImage size={16} /> : <FileText size={16} />}</span><div><strong>{archivo.name}</strong><small>{(archivo.size / 1024).toLocaleString('es-BO', { maximumFractionDigits: 0 })} KB · {archivo.type || 'tipo no identificado'}</small></div><button onClick={alCancelar}><RotateCcw size={14} /> Cambiar</button></div>
          <p className="entrega-nota">Al confirmar, se registra la fecha y hora de Bolivia. La extracción OCR quedará pendiente hasta conectar un motor de reconocimiento.</p>
          <footer className="entrega-pie"><button className="boton-secundario" onClick={alCancelar}>Cancelar</button><button className="boton-primario" onClick={alConfirmar}><Check size={15} /> Confirmar entrega</button></footer>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}
