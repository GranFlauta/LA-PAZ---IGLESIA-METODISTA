import { Clock3, Moon, Sun, Sunset } from 'lucide-react'
import type { Atmosfera, TonoAtmosfera } from '../../tipos/modelosSistema'

interface Props {
  atmosfera: Atmosfera
  tonoActual: TonoAtmosfera
  alCambiar: (valor: Atmosfera) => void
}

const opciones: { valor: Atmosfera; etiqueta: string; Icono: typeof Sun }[] = [
  { valor: 'auto', etiqueta: 'Auto Bolivia', Icono: Clock3 },
  { valor: 'dia', etiqueta: 'Día', Icono: Sun },
  { valor: 'tarde', etiqueta: 'Tarde', Icono: Sunset },
  { valor: 'noche', etiqueta: 'Noche', Icono: Moon },
]

export function ControlAtmosferaBolivia({ atmosfera, tonoActual, alCambiar }: Props) {
  return (
    <div className={`control-atmosfera atmosfera-${tonoActual}`}>
      <span className="atmosfera-rotulo"><i /> LUZ AMBIENTE</span>
      <div className="atmosfera-opciones">
        {opciones.map(({ valor, etiqueta, Icono }) => (
          <button key={valor} className={atmosfera === valor ? 'seleccionada' : ''} onClick={() => alCambiar(valor)} aria-pressed={atmosfera === valor}>
            <Icono size={14} /><span>{etiqueta}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
