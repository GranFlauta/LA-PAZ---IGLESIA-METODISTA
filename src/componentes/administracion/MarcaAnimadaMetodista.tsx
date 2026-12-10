import logoMetodista from '../../../RECURSOS/logo-metodista.svg'

interface Props {
  clase?: string
  etiqueta?: string
}

export function MarcaAnimadaMetodista({ clase = '', etiqueta = 'Hospital Metodista' }: Props) {
  return (
    <span className={`logo-destello marca-animada-metodista ${clase}`} role="img" aria-label={etiqueta}>
      <img src={logoMetodista} alt="" />
      <span
        aria-hidden="true"
        style={{ WebkitMaskImage: `url("${logoMetodista}")`, maskImage: `url("${logoMetodista}")` }}
      />
    </span>
  )
}
