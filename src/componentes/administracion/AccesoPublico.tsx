import { lazy, Suspense, useState } from 'react'
import { ArrowDownLeft, ArrowRight, Eye, EyeOff, MapPinned, ShieldCheck } from 'lucide-react'
import hospitalOscuro from '../../../RECURSOS/hospital-dark.svg'
import hospitalClaro from '../../../RECURSOS/hospital-light.svg'
import { MarcaAnimadaMetodista } from './MarcaAnimadaMetodista'
import type { EntidadTerritorial, TonoAtmosfera } from '../../tipos/modelosSistema'

const MapaOrbital3D = lazy(async () => {
  const modulo = await import('../mapa/MapaOrbital3D')
  return { default: modulo.MapaOrbital3D }
})

interface Props {
  entidades: EntidadTerritorial[]
  entidadActiva: EntidadTerritorial | null
  alSeleccionarEntidad: (entidad: EntidadTerritorial) => void
  tema: 'claro' | 'oscuro'
  tono: TonoAtmosfera
  alIngresar: (usuario: string, clave: string) => boolean
  alCambiarTema: () => void
}

export function AccesoPublico({ entidades, entidadActiva, alSeleccionarEntidad, tema, tono, alIngresar, alCambiarTema }: Props) {
  const [modo, setModo] = useState<'portada' | 'explorar'>('portada')
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [mostrarClave, setMostrarClave] = useState(false)
  const [error, setError] = useState('')
  const [exploracion, setExploracion] = useState(false)

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const ingresoValido = alIngresar(usuario, clave)
    if (!ingresoValido) {
      setError('No pudimos validar esas credenciales. Usa ADMIN o PEPE con la clave de demostración.')
      return
    }
    setError('')
  }

  function cambiarModo(nuevoModo: 'portada' | 'explorar') {
    setModo(nuevoModo)
    setExploracion(nuevoModo === 'explorar')
  }

  return (
    <main className={`acceso-publico tema-${tema}`}>
      <aside className="acceso-columna">
        <div className="acceso-marca">
          <MarcaAnimadaMetodista clase="logo-marca-acceso" etiqueta="Hospital Metodista" />
          <div><strong>Patrimonio IEMB</strong><span>Gestión jurídica · La Paz</span></div>
          <button className="tema-acceso" onClick={alCambiarTema} aria-label={`Cambiar al tema ${tema === 'oscuro' ? 'claro' : 'oscuro'}`}>{tema === 'oscuro' ? 'Claro' : 'Oscuro'}</button>
        </div>
        <form className="formulario-acceso" onSubmit={enviar}>
          <div className="acceso-titulo">
            <span className="acceso-sello"><ShieldCheck size={19} /></span>
            <div><h1>Accede a tu espacio</h1></div>
          </div>
          <p>Consulta el patrimonio institucional, sigue tus tareas y mantén cada entrega trazable.</p>
          <label>Usuario<input autoComplete="username" value={usuario} onChange={(evento) => setUsuario(evento.target.value)} placeholder="ADMIN o PEPE" /></label>
          <label>Contraseña<span className="campo-clave"><input autoComplete="current-password" type={mostrarClave ? 'text' : 'password'} value={clave} onChange={(evento) => setClave(evento.target.value)} placeholder="Ingresa la clave" /><button type="button" onClick={() => setMostrarClave((actual) => !actual)} aria-label={mostrarClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{mostrarClave ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
          {error && <p className="acceso-error" role="alert">{error}</p>}
          <button className="boton-entrar" type="submit">Ingresar al sistema <ArrowRight size={16} /></button>
          <div className="credenciales-demo"><span>Acceso de demostración</span><strong>ADMIN / 12345 <i /> PEPE / 12345</strong></div>
          <div className="acceso-separador"><span>O EXPLORA SIN INICIAR SESIÓN</span></div>
          <button className="boton-explorar-movil" type="button" onClick={() => cambiarModo(modo === 'explorar' ? 'portada' : 'explorar')}><MapPinned size={16} /> {modo === 'explorar' ? 'Volver a Portada' : 'Explorar Bolivia'} <ArrowDownLeft size={14} /></button>
          <p className="aviso-publico">La exploración pública muestra solo ubicaciones de referencia. Los expedientes requieren iniciar sesión.</p>
        </form>
        <footer className="acceso-pie"><span>© Iglesia Evangélica Metodista en Bolivia</span><span>La Paz · Bolivia</span></footer>
      </aside>
      <section className={`acceso-escenario escena-${modo}`} aria-label={modo === 'portada' ? 'Portada institucional' : 'Exploración territorial pública'}>
        <img className="fondo-hospital" src={tema === 'oscuro' ? hospitalOscuro : hospitalClaro} alt="" />
        <div className="escenario-velo" />
        <nav className="navegacion-portada" aria-label="Exploración pública">
          <button className={modo === 'portada' ? 'activo' : ''} onClick={() => cambiarModo('portada')}>Portada</button>
          <button className={modo === 'explorar' ? 'activo' : ''} onClick={() => cambiarModo('explorar')}><MapPinned size={14} /> Explorar Bolivia</button>
        </nav>
        <div className={`emblema-portada ${exploracion ? 'emblema-reducido' : ''}`} aria-hidden={modo === 'explorar'}>
          <MarcaAnimadaMetodista clase="logo-portada" etiqueta="Emblema de la Iglesia Evangélica Metodista en Bolivia" />
          <h2>Servicio, fe y compromiso con Bolivia</h2>
          <span className="portada-ubicacion">Iglesia Evangélica Metodista en Bolivia <i /> La Paz</span>
        </div>
        <div className={`explorador-publico ${modo === 'explorar' ? 'explorador-visible' : ''}`}>
          {modo === 'explorar' && <Suspense fallback={<div className="indicador-cargando-mapa"><span>CARGANDO MAPA</span></div>}>
            <MapaOrbital3D entidades={entidades.filter((entidad) => entidad.latitud !== undefined && entidad.longitud !== undefined)} entidadActiva={entidadActiva} tono={tono} alSeleccionar={alSeleccionarEntidad} />
          </Suspense>}
          <div className="mapa-publico-cabecera"><span>EXPLORACIÓN PÚBLICA</span><strong>La Paz · Bolivia</strong></div>
          {entidadActiva && <div className="ficha-publica"><MapPinned size={16} /><span><strong>{entidadActiva.nombre}</strong><small>{entidadActiva.ciudad} · {entidadActiva.direccion}{entidadActiva.ubicacionAproximada ? ' · Ubicación aproximada de demostración' : ''}</small></span><i>INVENTARIO</i></div>}
        </div>
        <div className="pie-escenario"><span>Inventario territorial · datos según lámina institucional 2024</span><span>OpenFreeMap <i /> MapLibre</span></div>
      </section>
    </main>
  )
}
