import logoIemb from '../../../RECURSOS/IEMB_vector.svg'

interface Props {
  clase?: string
  etiqueta?: string
}

export function MarcaAnimadaMetodista({ clase = '', etiqueta = 'Iglesia Evangélica Metodista en Bolivia' }: Props) {
  return (
    <span className={`logo-destello marca-animada-metodista ${clase}`} role="img" aria-label={etiqueta}>
      <img className="iemb-logotipo-animado" src={logoIemb} alt="" draggable="false" />
    </span>
  )
}
