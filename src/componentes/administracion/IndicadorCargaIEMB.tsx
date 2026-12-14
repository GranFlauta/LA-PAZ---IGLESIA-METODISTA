import { MarcaAnimadaMetodista } from './MarcaAnimadaMetodista'

interface Props {
  clase?: string
}

export function IndicadorCargaIEMB({ clase = '' }: Props) {
  return (
    <div className={`indicador-carga-iemb ${clase}`} role="status" aria-live="polite">
      <MarcaAnimadaMetodista clase="marca-carga-iemb" />
      <span>Cargando...</span>
    </div>
  )
}
