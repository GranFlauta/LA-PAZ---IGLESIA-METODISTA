import { BarChart3, FileBarChart2, FileText, FolderClosed, Home, MapPin, PanelLeftClose, PanelLeftOpen, UserRound, UsersRound } from 'lucide-react'
import { MarcaAnimadaMetodista } from './MarcaAnimadaMetodista'
import type { PaginaSistema, RolUsuario } from '../../tipos/modelosSistema'

interface Props {
  rol: RolUsuario
  pagina: PaginaSistema
  compacta: boolean
  abierta: boolean
  alCambiarPagina: (pagina: PaginaSistema) => void
  alAlternar: () => void
}

const grupos: { titulo: string; enlaces: { id: PaginaSistema; titulo: string; Icono: typeof Home; soloJefe?: boolean }[] }[] = [
  {
    titulo: 'ESPACIO DE TRABAJO',
    enlaces: [
      { id: 'inicio', titulo: 'Resumen', Icono: Home },
      { id: 'territorio', titulo: 'Territorio', Icono: MapPin },
      { id: 'expedientes', titulo: 'Expedientes', Icono: FolderClosed },
      { id: 'trazabilidad', titulo: 'Trazabilidad', Icono: FileText },
    ],
  },
  {
    titulo: 'GESTIÓN Y REPORTES',
    enlaces: [
      { id: 'usuarios', titulo: 'Usuarios y asignaciones', Icono: UsersRound, soloJefe: true },
      { id: 'informes', titulo: 'Informes', Icono: FileBarChart2, soloJefe: true },
      { id: 'estadisticas', titulo: 'Estadísticas', Icono: BarChart3, soloJefe: true },
      { id: 'perfil', titulo: 'Mi perfil', Icono: UserRound },
    ],
  },
]

export function NavegacionLateral({ rol, pagina, compacta, abierta, alCambiarPagina, alAlternar }: Props) {
  const enlacesMoviles = grupos.flatMap((grupo) => grupo.enlaces).filter((enlace) =>
    !enlace.soloJefe || rol === 'JEFE',
  ).filter((enlace) => ['inicio', 'territorio', 'expedientes', 'trazabilidad', 'informes', 'perfil'].includes(enlace.id))

  return (
    <>
      {abierta && <button className="velo-navegacion" aria-label="Cerrar navegación" onClick={alAlternar} />}
      <aside className={`navegacion-lateral ${compacta ? 'navegacion-compacta' : ''} ${abierta ? 'navegacion-abierta' : ''}`}>
        <div className="marca-lateral">
          <MarcaAnimadaMetodista clase="logo-marca-lateral" />
          {!compacta && <span><strong>IEMB</strong><small>GESTIÓN PATRIMONIAL</small></span>}
          <button className="boton-colapsar-menu" onClick={alAlternar} aria-label={compacta ? 'Expandir navegación' : 'Contraer navegación'}>
            {compacta ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
          </button>
        </div>
        <nav className="grupos-navegacion" aria-label="Módulos del sistema">
          {grupos.map((grupo) => {
            const enlaces = grupo.enlaces.filter((enlace) => !enlace.soloJefe || rol === 'JEFE')
            if (!enlaces.length) return null
            return <section className="grupo-navegacion" key={grupo.titulo} aria-label={grupo.titulo}>
              {!compacta && <h2>{grupo.titulo}</h2>}
              {enlaces.map(({ id, titulo, Icono }) => (
                <button key={id} className={pagina === id ? 'enlace-lateral activo' : 'enlace-lateral'} onClick={() => { alCambiarPagina(id); if (abierta) alAlternar() }} aria-current={pagina === id ? 'page' : undefined} title={compacta ? titulo : undefined}>
                  <Icono size={20} aria-hidden="true" />
                  {!compacta && <span>{titulo}</span>}
                </button>
              ))}
            </section>
          })}
        </nav>
        {!compacta && <div className="estado-institucional"><span /> INVENTARIO IEMB · LA PAZ</div>}
      </aside>
      <nav className="navegacion-movil" aria-label="Pestañas principales">
        {enlacesMoviles.map(({ id, titulo, Icono }) => (
          <button key={id} className={pagina === id ? 'pestana-movil activa' : 'pestana-movil'} onClick={() => alCambiarPagina(id)} aria-current={pagina === id ? 'page' : undefined}>
            <Icono size={22} aria-hidden="true" />
            <span>{titulo}</span>
          </button>
        ))}
        {rol === 'JEFE' && <button className={pagina === 'usuarios' || pagina === 'estadisticas' ? 'pestana-movil activa' : 'pestana-movil'} onClick={() => alCambiarPagina(pagina === 'usuarios' ? 'estadisticas' : 'usuarios')} aria-label="Abrir gestión de usuarios o estadísticas">
          {pagina === 'estadisticas' ? <BarChart3 size={22} aria-hidden="true" /> : <UsersRound size={22} aria-hidden="true" />}
          <span>{pagina === 'estadisticas' ? 'Estadísticas' : 'Usuarios'}</span>
        </button>}
      </nav>
    </>
  )
}
