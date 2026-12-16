import { lazy, Suspense, useMemo, useState } from 'react'
import { ArrowDownLeft, ArrowRight, Eye, EyeOff, MapPinned, ShieldCheck } from 'lucide-react'
import hotelOscuro from '../../../RECURSOS/hotel-john-wesley-frontal-dark.svg'
import hotelClaro from '../../../RECURSOS/hotel-john-wesley-frontal-light.svg'
import { MarcaAnimadaMetodista } from './MarcaAnimadaMetodista'
import { IndicadorCargaIEMB } from './IndicadorCargaIEMB'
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
  const entidadesConUbicacion = useMemo(
    () => entidades.filter((entidad) => typeof entidad.latitud === 'number' && typeof entidad.longitud === 'number'),
    [entidades],
  )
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
      setError('No pudimos validar las credenciales. Revisa el usuario y la contraseña de demostración.')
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
          <MarcaAnimadaMetodista clase="logo-marca-acceso" etiqueta="Iglesia Evangélica Metodista en Bolivia" />
          <div><strong>Patrimonio IEMB</strong><span>Gestión jurídica · La Paz</span></div>
          <button className="tema-acceso" onClick={alCambiarTema} aria-label={`Cambiar al tema ${tema === 'oscuro' ? 'claro' : 'oscuro'}`}>{tema === 'oscuro' ? 'Claro' : 'Oscuro'}</button>
        </div>
        <form className="formulario-acceso" onSubmit={enviar}>
          <div className="acceso-titulo">
            <span className="acceso-sello"><ShieldCheck size={19} /></span>
            <div><h1>Accede a tu espacio</h1></div>
          </div>
          <p>Consulta el patrimonio institucional, sigue tus tareas y mantén cada entrega trazable.</p>
          <label>Usuario<input autoComplete="username" value={usuario} onChange={(evento) => setUsuario(evento.target.value)} placeholder="Ingresa tu usuario" /></label>
          <label>Contraseña<span className="campo-clave"><input autoComplete="current-password" type={mostrarClave ? 'text' : 'password'} value={clave} onChange={(evento) => setClave(evento.target.value)} placeholder="Ingresa la clave" /><button type="button" onClick={() => setMostrarClave((actual) => !actual)} aria-label={mostrarClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}>{mostrarClave ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
          {error && <p className="acceso-error" role="alert">{error}</p>}
          <button className="boton-entrar" type="submit">Ingresar al sistema <ArrowRight size={16} /></button>
          <div className="credenciales-demo"><span>Ingresar con usuario: PEPE y contraseña: 12345</span></div>
          <button className="boton-explorar-movil" type="button" onClick={() => cambiarModo(modo === 'explorar' ? 'portada' : 'explorar')}><MapPinned size={16} /> {modo === 'explorar' ? 'Volver a Portada' : 'Explorar Bolivia'} <ArrowDownLeft size={14} /></button>
          <p className="aviso-publico">La exploración pública muestra solo ubicaciones de referencia. Los expedientes requieren iniciar sesión.</p>
        </form>
        <footer className="acceso-pie"><span>© Iglesia Evangélica Metodista en Bolivia</span><span>La Paz · Bolivia</span></footer>
      </aside>
      <section className={`acceso-escenario escena-${modo}`} aria-label={modo === 'portada' ? 'Portada institucional' : 'Exploración territorial pública'}>
        <img className="fondo-hotel" src={tema === 'oscuro' ? hotelOscuro : hotelClaro} alt="" />
        <div className="escenario-velo" />
        <div className={`cielo-dinamico cielo-dinamico-${tono}`} aria-hidden="true">
          {tono === 'tarde' && <svg className="aves-atardecer" viewBox="0 0 1000 260" preserveAspectRatio="none">
            <g className="aves-vuelo aves-vuelo-uno" fill="none" stroke="#151719" strokeLinecap="round" strokeWidth="3">
              <path d="M75 115q18-17 36 0q18-17 36 0M260 72q14-13 28 0q14-13 28 0M575 142q17-15 34 0q17-15 34 0M770 88q13-12 26 0q13-12 26 0" />
            </g>
            <g className="aves-vuelo aves-vuelo-dos" fill="none" stroke="#151719" strokeLinecap="round" strokeWidth="2.5">
              <path d="M145 180q12-11 24 0q12-11 24 0M430 93q13-12 26 0q13-12 26 0M670 191q12-11 24 0q12-11 24 0M895 142q11-10 22 0q11-10 22 0" />
            </g>
          </svg>}
        </div>
        <nav className="navegacion-portada" aria-label="Exploración pública">
          <button className={modo === 'portada' ? 'activo' : ''} onClick={() => cambiarModo('portada')}>Portada</button>
          <button className={modo === 'explorar' ? 'activo' : ''} onClick={() => cambiarModo('explorar')}><MapPinned size={14} /> Explorar Bolivia</button>
        </nav>
        <div className={`emblema-portada ${exploracion ? 'emblema-reducido' : ''}`} aria-hidden={modo === 'explorar'}>
          <MarcaAnimadaMetodista clase="logo-portada" etiqueta="Emblema de la Iglesia Evangélica Metodista en Bolivia" />
        </div>
        <div className={`explorador-publico ${modo === 'explorar' ? 'explorador-visible' : ''}`}>
          {modo === 'explorar' && <Suspense fallback={<IndicadorCargaIEMB clase="carga-chunk-mapa" />}>
            <MapaOrbital3D entidades={entidadesConUbicacion} entidadActiva={entidadActiva} tono={tono} alSeleccionar={alSeleccionarEntidad} />
          </Suspense>}
          <div className="mapa-publico-cabecera"><span>EXPLORACIÓN PÚBLICA</span><strong>La Paz · Bolivia</strong></div>
          {entidadActiva && <div className="ficha-publica"><MapPinned size={16} /><span><strong>{entidadActiva.nombre}</strong><small>{entidadActiva.ciudad} · {entidadActiva.direccion}{entidadActiva.ubicacionAproximada ? ' · Ubicación aproximada de demostración' : ''}</small></span><i>INVENTARIO</i></div>}
        </div>
        <div className="pie-escenario"><span>Inventario territorial · datos según lámina institucional 2024</span><span>OpenFreeMap <i /> MapLibre</span></div>
      </section>
    </main>
  )
}
