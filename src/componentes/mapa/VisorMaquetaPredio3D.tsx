import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, Building2, Move3D, X } from 'lucide-react'
import type { EntidadTerritorial, TonoAtmosfera } from '../../tipos/modelosSistema'

interface Props {
  entidad: EntidadTerritorial
  tono: TonoAtmosfera
  alCerrar: () => void
}

export function VisorMaquetaPredio3D({ entidad, tono, alCerrar }: Props) {
  const [giro, setGiro] = useState({ x: -18, y: 28 })
  const arrastre = useRef<{ x: number; y: number } | null>(null)

  function iniciarArrastre(evento: React.PointerEvent<HTMLDivElement>) {
    arrastre.current = { x: evento.clientX, y: evento.clientY }
    evento.currentTarget.setPointerCapture(evento.pointerId)
  }

  function mover(evento: React.PointerEvent<HTMLDivElement>) {
    if (!arrastre.current) return
    const anterior = arrastre.current
    setGiro((actual) => ({ x: Math.max(-48, Math.min(20, actual.x + (evento.clientY - anterior.y) * 0.4)), y: actual.y + (evento.clientX - anterior.x) * 0.45 }))
    arrastre.current = { x: evento.clientX, y: evento.clientY }
  }

  return (
    <AnimatePresence>
      <motion.div className="cortina-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(evento) => evento.target === evento.currentTarget && alCerrar()}>
        <motion.section className={`modal-maqueta ambiente-${tono}`} initial={{ opacity: 0, scale: 0.96, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} aria-label="Maqueta arquitectónica 3D">
          <div className="maqueta-cabecera">
            <div className="maqueta-titulo-icono"><span><Building2 size={18} /></span><div><span className="etiqueta-seccion">MODELO DIGITAL · VOLUMETRÍA ESQUEMÁTICA</span><h2>{entidad.nombre}</h2></div></div>
            <button className="boton-icono" onClick={alCerrar} aria-label="Cerrar maqueta"><X size={19} /></button>
          </div>
          <div className="maqueta-escena" onPointerDown={iniciarArrastre} onPointerMove={mover} onPointerUp={() => { arrastre.current = null }} onPointerCancel={() => { arrastre.current = null }}>
            <div className="maqueta-cielo" />
            <div className="maqueta-dato maqueta-norte"><ArrowUpRight size={13} /> NORTE</div>
            <div className="maqueta-modelo" style={{ transform: `translate(-50%, -50%) rotateX(${giro.x}deg) rotateY(${giro.y}deg)` }}>
              <div className="solar-base"><span className="linea-lote linea-uno" /><span className="linea-lote linea-dos" /></div>
              <div className="patio-maqueta"><div className="arbol-maqueta" /><div className="arbol-maqueta segundo" /></div>
              <div className="volumen-templo">
                <div className="templo-frente"><div className="puerta-templo" /><div className="ventana-templo" /><div className="ventana-templo segunda" /></div>
                <div className="templo-lateral"><div className="ventana-lateral" /></div>
                <div className="techo-templo"><div className="cruz-techo" /></div>
              </div>
              <div className="anexo-templo"><div className="techo-anexo" /></div>
              <div className="colindancia-via" />
            </div>
            <div className="maqueta-dato maqueta-cota"><ArrowDownLeft size={13} /> {entidad.superficie} <span>SUPERFICIE REGISTRADA</span></div>
            <div className="maqueta-interaccion"><Move3D size={14} /> Arrastra para orbitar el modelo</div>
            <div className="maqueta-leyenda"><i className="leyenda-templo" /> Templo <i className="leyenda-patio" /> Patio / jardín <i className="leyenda-lote" /> Límite predial</div>
          </div>
          <div className="maqueta-pie"><span><i /> Iluminación: <strong>{tono === 'dia' ? 'Luz natural diurna' : tono === 'tarde' ? 'Atardecer andino' : 'Noche · luminarias activas'}</strong></span><span>Representación conceptual · sin escala catastral</span></div>
        </motion.section>
      </motion.div>
    </AnimatePresence>
  )
}
