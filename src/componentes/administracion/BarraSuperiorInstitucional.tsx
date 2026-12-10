import { BarChart3, FileBarChart2, FileText, FolderClosed, Home, LogOut, MapPin, Moon, Sun, UserRound, UsersRound } from 'lucide-react'
import { MarcaAnimadaMetodista } from './MarcaAnimadaMetodista'
import type { PaginaSistema, RolUsuario } from '../../tipos/modelosSistema'

interface Props {
  rol: RolUsuario
  nombre: string
  hora: string
  pagina: PaginaSistema
  tema: 'claro' | 'oscuro'
  alCambiarPagina: (pagina: PaginaSistema) => void
  alCambiarTema: () => void
  alCerrarSesion: () => void
}

const enlaces: { id: PaginaSistema; titulo: string; soloJefe?: boolean }[] = [
  { id: 'inicio', titulo: 'Inicio' },
  { id: 'territorio', titulo: 'Territorio y distritos' },
  { id: 'expedientes', titulo: 'Expedientes' },
  { id: 'trazabilidad', titulo: 'Trazabilidad' },
  { id: 'usuarios', titulo: 'Usuarios', soloJefe: true },
  { id: 'informes', titulo: 'Informes', soloJefe: true },
  { id: 'estadisticas', titulo: 'Estadísticas', soloJefe: true },
  { id: 'perfil', titulo: 'Mi perfil' },
]

const iconosEnlace = {
  inicio: Home,
  territorio: MapPin,
  expedientes: FolderClosed,
  trazabilidad: FileText,
  usuarios: UsersRound,
  informes: FileBarChart2,
  estadisticas: BarChart3,
  perfil: UserRound,
}

export function BarraSuperiorInstitucional({ rol, nombre, hora, pagina, tema, alCambiarPagina, alCambiarTema, alCerrarSesion }: Props) {
  return (
    <header className="barra-institucional">
      <a className="marca-app" href="#" onClick={(evento) => { evento.preventDefault(); alCambiarPagina('inicio') }} aria-label="Ir al inicio del Sistema Jurídico Patrimonial">
        <MarcaAnimadaMetodista clase="logo-marca-app" />
        <span><strong>Patrimonio IEMB</strong><small>La Paz · Gestión jurídica</small></span>
      </a>
      <nav className="navegacion-principal" aria-label="Navegación institucional">
        {enlaces.filter((enlace) => !enlace.soloJefe || rol === 'JEFE').map((enlace) => {
          const Icono = iconosEnlace[enlace.id]
          return <button key={enlace.id} className={pagina === enlace.id ? 'navegacion-activa' : ''} onClick={() => alCambiarPagina(enlace.id)} aria-current={pagina === enlace.id ? 'page' : undefined}>
            <Icono size={17} aria-hidden="true" /><span>{enlace.titulo}</span>
          </button>
        })}
      </nav>
      <div className="perfil-app">
        <span className="reloj-app">{hora} <small>BOT</small></span>
        <button className="tema-app" onClick={alCambiarTema} aria-label={`Cambiar a tema ${tema === 'oscuro' ? 'claro' : 'oscuro'}`}>
          {tema === 'oscuro' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <span className="avatar-app">{nombre.split(' ').map((parte) => parte[0]).slice(0, 2).join('').toLocaleUpperCase('es')}</span>
        <span className="perfil-app-nombre"><strong>{nombre}</strong><small>{rol === 'JEFE' ? 'Jefe · Administración' : 'Encargado · El Alto'}</small></span>
        <button className="salir-app" onClick={alCerrarSesion} aria-label="Cerrar sesión"><LogOut size={15} /></button>
      </div>
    </header>
  )
}
