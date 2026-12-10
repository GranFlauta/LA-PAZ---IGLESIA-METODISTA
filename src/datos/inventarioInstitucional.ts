import type { EntidadTerritorial } from '../tipos/modelosSistema'

const fuente = 'Lámina institucional de La Paz · inventario 2024'

const instituciones: EntidadTerritorial[] = [
  { id: 'colegio-instituto-americano', nombre: 'Colegio Instituto Americano – La Paz', distrito: 'Sin asignación', categoria: 'Colegio', ciudad: 'La Paz', direccion: 'La Paz, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'colegio-nestor-penaranda', nombre: 'Colegio Néstor Peñaranda – La Paz', distrito: 'Sin asignación', categoria: 'Colegio', ciudad: 'La Paz', direccion: 'La Paz, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'colegio-americano-obrajes', nombre: 'Colegio Americano Obrajes', distrito: 'Sin asignación', categoria: 'Colegio', ciudad: 'La Paz', localidad: 'Obrajes', direccion: 'Obrajes, La Paz; ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'hospital-metodista-la-paz', nombre: 'Hospital Metodista', distrito: 'Sin asignación', categoria: 'Salud', ciudad: 'La Paz', direccion: 'La Paz; punto de exposición aproximado', latitud: -16.5052, longitud: -68.1196, superficie: '—', distritoEclesiastico: null, fuente: `${fuente}; coordenada aproximada de demostración`, caracterDato: 'inventario-2024', ubicacionAproximada: true },
  { id: 'kori-wawanaka', nombre: 'Kori Wawanaka', distrito: 'Sin asignación', categoria: 'Servicio social', ciudad: 'La Paz', direccion: 'La Paz, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'albergue-adulto-mayor', nombre: 'Albergue Adulto Mayor', distrito: 'Sin asignación', categoria: 'Servicio social', ciudad: 'La Paz', direccion: 'La Paz, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'casa-episcopal', nombre: 'Casa Episcopal', distrito: 'Sin asignación', categoria: 'Edificio', ciudad: 'La Paz', direccion: 'La Paz, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'edificio-cosmos', nombre: 'Edificio Cosmos', distrito: 'Sin asignación', categoria: 'Edificio', ciudad: 'La Paz', direccion: 'La Paz, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'hotel-john-wesley', nombre: 'Hotel Jonh Wesley', distrito: 'Sin asignación', categoria: 'Hotel', ciudad: 'La Paz', direccion: 'La Paz, grafía y ubicación pendientes de verificación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024', verificarGrafia: true },
  { id: 'colegio-metodista-andino', nombre: 'Colegio Metodista Andino', distrito: 'Sin asignación', categoria: 'Colegio', ciudad: 'El Alto', direccion: 'El Alto, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'casa-fefeme-tabita', nombre: 'Casa de FE.FE.ME. «TABITA»', distrito: 'Sin asignación', categoria: 'Servicio social', ciudad: 'El Alto', direccion: 'El Alto, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
  { id: 'hospital-metodista-el-alto', nombre: 'Hospital Metodista', distrito: 'Sin asignación', categoria: 'Salud', ciudad: 'El Alto', direccion: 'El Alto, ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
]

const nombresIglesias = [
  'El Redentor', 'La Resurrección', 'La Reforma', 'El Mesías', 'Pan de Vida', 'Emaús', 'San Lucas', 'San Pablo',
  'Monte de Horeb', 'Río Jordán', 'Buenas Nuevas', 'Apóstol San Pedro', 'Espíritu Santo', 'Santidad y Justicia',
  'Emmanuel', 'Reino Celestial',
]

const iglesias: EntidadTerritorial[] = nombresIglesias.map((nombre) => ({
  id: `iglesia-norte-a-${nombre.toLocaleLowerCase('es').replace(/ /g, '-')}`,
  nombre,
  distrito: 'Sin asignación',
  categoria: 'Iglesia',
  ciudad: 'La Paz',
  direccion: nombre === 'Pan de Vida' ? 'Totorani; relación de localidad según lámina 2024' : nombre === 'Río Jordán' ? 'Uni, Circuito Illimani; relación según lámina 2024' : 'Localidad pendiente de cotejo con la lámina institucional',
  localidad: nombre === 'Pan de Vida' ? 'Totorani' : nombre === 'Río Jordán' ? 'Uni' : undefined,
  superficie: '—',
  distritoEclesiastico: null,
  grupoLamina: 'Iglesias – Norte A',
  fuente,
  caracterDato: 'inventario-2024',
}))

const institucionesAvanzadas: EntidadTerritorial[] = [
  { id: 'avanzada-la-semilla', nombre: 'La Semilla', distrito: 'Sin asignación', categoria: 'Avanzada', ciudad: 'La Paz', direccion: 'Avanzada de Monte de Horeb; ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, grupoLamina: 'Monte de Horeb', fuente, caracterDato: 'inventario-2024' },
  { id: 'avanzada-nueva-esperanza', nombre: 'Nueva Esperanza', distrito: 'Sin asignación', categoria: 'Avanzada', ciudad: 'La Paz', direccion: 'Ubicación pendiente de validación', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
]

const puntosPredicacion: EntidadTerritorial[] = [
  { id: 'predicacion-jucumarca', nombre: 'Jucumarca', distrito: 'Sin asignación', categoria: 'Punto de predicación', ciudad: 'La Paz', direccion: 'Circuito Illimani; localidad según lámina 2024', superficie: '—', distritoEclesiastico: null, grupoLamina: 'Circuito Illimani', fuente, caracterDato: 'inventario-2024' },
  { id: 'predicacion-wacawacani', nombre: 'Wacawacani', distrito: 'Sin asignación', categoria: 'Punto de predicación', ciudad: 'La Paz', direccion: 'Circuito Illimani; localidad según lámina 2024', superficie: '—', distritoEclesiastico: null, grupoLamina: 'Circuito Illimani', fuente, caracterDato: 'inventario-2024' },
  { id: 'predicacion-buen-pastor-achocalla', nombre: 'El Buen Pastor', distrito: 'Sin asignación', categoria: 'Punto de predicación', ciudad: 'La Paz', localidad: 'Achocalla', direccion: 'Achocalla; localidad según lámina 2024', superficie: '—', distritoEclesiastico: null, fuente, caracterDato: 'inventario-2024' },
]

export const distritosEclesiasticos = [
  'El Alto', 'Valle Verde', 'Valle Andino', 'Cordillera Warisata', 'Lago', 'Copacabana', 'Norte B', 'Kollasuyo', 'Kollasuyo Norte',
]

export const inventarioInstitucionalLaPaz = [...instituciones, ...iglesias, ...institucionesAvanzadas, ...puntosPredicacion]
