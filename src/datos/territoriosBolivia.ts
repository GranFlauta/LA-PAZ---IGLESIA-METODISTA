import type { EntidadTerritorial } from '../tipos/modelosSistema'

export const distritosLaPaz = [
  'Todos los distritos',
  'El Alto',
  'Valle Verde',
  'Valle Andino',
  'Cordillera Warisata',
  'Lago',
  'Copacabana',
  'Norte B',
  'Kollasuyo',
  'Kollasuyo Norte',
  'Pendiente de relación',
]

export const entidadesLaPaz: EntidadTerritorial[] = [
  { id: 'iglesia-central', nombre: 'Iglesia Metodista Central', distrito: 'La Paz Centro', categoria: 'Iglesia', direccion: 'Calle Comercio, centro histórico — La Paz', ciudad: 'La Paz', latitud: -16.4972, longitud: -68.1336, superficie: '842,60 m²', distritoEclesiastico: null, fuente: 'Punto de demostración del prototipo', caracterDato: 'simulado', ubicacionAproximada: true },
  { id: 'iglesia-16-julio', nombre: 'Iglesia Metodista N.º 2', distrito: 'El Alto Norte', categoria: 'Iglesia', direccion: 'Zona 16 de Julio, avenida Alfonso Ugarte — El Alto', ciudad: 'El Alto', localidad: 'Zona 16 de Julio', latitud: -16.4896, longitud: -68.1918, superficie: '1.204,35 m²', distritoEclesiastico: 'El Alto', fuente: 'Punto de demostración del prototipo', caracterDato: 'simulado', ubicacionAproximada: true },
  { id: 'predio-villa-adela', nombre: 'Colegio / Predio Metodista N.º 4', distrito: 'El Alto Sur', categoria: 'Colegio', direccion: 'Villa Adela, avenida Bolivia — El Alto', ciudad: 'El Alto', localidad: 'Villa Adela', latitud: -16.5421, longitud: -68.2143, superficie: '2.810,00 m²', distritoEclesiastico: 'El Alto', fuente: 'Punto de demostración del prototipo', caracterDato: 'simulado', ubicacionAproximada: true },
  { id: 'iglesia-zona-sur', nombre: 'Iglesia Metodista de Obrajes', distrito: 'Zona Sur', categoria: 'Iglesia', direccion: 'Calle 5, zona Obrajes — La Paz', ciudad: 'La Paz', localidad: 'Obrajes', latitud: -16.5351, longitud: -68.0884, superficie: '696,42 m²', distritoEclesiastico: null, fuente: 'Punto de demostración del prototipo', caracterDato: 'simulado', ubicacionAproximada: true },
  { id: 'predio-viacha', nombre: 'Predio Metodista Viacha', distrito: 'Viacha', categoria: 'Predio', direccion: 'Plaza principal, Viacha — La Paz', ciudad: 'La Paz', localidad: 'Viacha', latitud: -16.6532, longitud: -68.2967, superficie: '1.550,00 m²', distritoEclesiastico: null, fuente: 'Punto de demostración del prototipo', caracterDato: 'simulado', ubicacionAproximada: true },
  { id: 'iglesia-achacachi', nombre: 'Iglesia Metodista de Achacachi', distrito: 'Achacachi', categoria: 'Iglesia', direccion: 'Avenida Sorata, Achacachi — La Paz', ciudad: 'La Paz', localidad: 'Achacachi', latitud: -16.0504, longitud: -68.6856, superficie: '510,80 m²', distritoEclesiastico: null, fuente: 'Punto de demostración del prototipo', caracterDato: 'simulado', ubicacionAproximada: true },
]
