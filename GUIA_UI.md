Actúa como un Creative Frontend Developer Senior especializado en
experiencias web cinematográficas, visualización arquitectónica,
interfaces inmobiliarias de lujo, animación procedural, optimización
gráfica y experiencias interactivas 2.5D.

Trabaja directamente sobre el proyecto existente del Sistema de
Gestión Documental Jurídica de la Iglesia Evangélica Metodista
en Bolivia (IEMB).

OBJETIVO PRINCIPAL

Transformar visualmente la pantalla de inicio de sesión y la
portada del dashboard en una experiencia arquitectónica inmersiva,
dinámica, cinematográfica e institucional.

La inspiración visual son los sitios inmobiliarios internacionales
que presentan edificios mediante movimientos de cámara, iluminación
ambiental, profundidad, acercamientos, paralaje y transiciones
similares a las experiencias cinematográficas de videojuegos modernos.

La escena debe sentirse viva y reaccionar al usuario.

La implementación debe funcionar mediante código ejecutado en tiempo
real dentro del navegador, optimizado para equipos de oficina con
recursos limitados.

==================================================
1. INSPECCIÓN Y CONTEXTO
==================================================

Antes de implementar:

- Inspecciona la arquitectura actual del proyecto.
- Revisa las dependencias instaladas.
- Lee ./.agents/skills/impeccable/SKILL.md si está disponible.
- Examina los componentes existentes de login y dashboard.
- Examina la carpeta RECURSOS/.
- Identifica la implementación actual del tema claro y oscuro.
- Conserva las funcionalidades de autenticación, navegación,
  roles, permisos y gestión documental.

Recursos gráficos principales:

RECURSOS/hotel-john-wesley-frontal-light.svg
RECURSOS/hotel-john-wesley-frontal-dark.svg

Utiliza los nombres reales encontrados en el proyecto si existen
diferencias de escritura.

Implementa primero el Hotel John Wesley como escenario principal.

Diseña el componente de forma reutilizable para admitir después
otros escenarios como el Hospital Metodista, colegios, iglesias
y edificios institucionales en el futuro.

==================================================
2. TECNOLOGÍA Y RENDIMIENTO
==================================================

Implementar preferentemente con:

- React.
- TypeScript.
- Vite.
- CSS avanzado.
- CSS Transform 3D.
- CSS Custom Properties.
- CSS Keyframes.
- SVG.
- Canvas 2D.
- requestAnimationFrame.
- Pointer Events.
- WebP o AVIF para texturas rasterizadas optimizadas.

Reutilizar Framer Motion si ya está instalado y aporta beneficios.

Evitar incorporar dependencias innecesarias para efectos que
puedan realizarse directamente con CSS y TypeScript.

Evitar:

- Videos MP4 o WebM de fondo.
- GIF animados.
- Modelos GLB pesados.
- Motores gráficos completos para esta portada.
- Dependencias externas que requieran API keys.
- Suscripciones.
- Renderizados continuos de React por movimiento del cursor.
- Animaciones que provoquen recalcular el layout constantemente.

==================================================
3. PREPARACIÓN PROFESIONAL DE LOS RECURSOS
==================================================

Inspecciona internamente los SVG proporcionados.

Estos archivos pueden contener imágenes JPEG incrustadas en
Base64 y degradados superpuestos.

Extrae las imágenes originales incrustadas cuando sea conveniente,
genera derivados optimizados y conserva los archivos originales.

Compara las dos versiones, diurna y nocturna, y alinea su
geometría para evitar saltos, desplazamientos o imágenes dobles
durante las transiciones.

Prepara las capas utilizando máscaras SVG, clip-path y máscaras
de transparencia creadas siguiendo la silueta real de los elementos.

La escena deberá componerse de:

CAPA 01. Cielo dinámico.
CAPA 02. Nubes y estrellas.
CAPA 03. Pájaros.
CAPA 04. Edificios secundarios y entorno.
CAPA 05. Hotel John Wesley.
CAPA 06. Iluminación de ventanas.
CAPA 07. Vegetación y árboles.
CAPA 08. Asfalto, jardín y primer plano.
CAPA 09. Degradado de integración visual.
CAPA 10. Logotipo institucional y formulario.

Recortar correctamente el cielo de las imágenes originales
para permitir visualizar el cielo procedural detrás del edificio.

Respetar la arquitectura real de la fachada.

Conservar:

- Muros blancos.
- Paneles azules.
- Ventanas.
- Torreones laterales.
- Banderas.
- Cafetería.
- Acceso principal.
- Locales comerciales.
- Árboles del lado derecho.
- Jardines y asfalto.

Cuando se separen elementos para aplicar paralaje, reconstruir
o cubrir adecuadamente las zonas que queden expuestas durante
el movimiento.

Si una capa no puede separarse correctamente, conservarla unida
al edificio y reducir su desplazamiento.

==================================================
4. MOTOR DE ATMÓSFERA DINÁMICA
==================================================

Crear un sistema de iluminación ambiental basado en la hora
oficial de Bolivia.

Utilizar:

Intl.DateTimeFormat con timeZone: "America/La_Paz".

Detectar la hora al iniciar la aplicación y actualizarla cada
60 segundos. Volver a sincronizar al recuperar la visibilidad
de la pestaña.

Configurar los siguientes ambientes:

05:30 - 07:00 → AMANECER
07:00 - 12:00 → MAÑANA
12:00 - 17:30 → DÍA
17:30 - 19:00 → ATARDECER
19:00 - 05:30 → NOCHE

Interpolar gradualmente los valores de iluminación, color,
opacidad, temperatura y luminosidad.

Evitar cambios bruscos.

Implementar los ambientes mediante variables CSS y transiciones.

Incluir un selector discreto de ambiente:

- Automático Bolivia.
- Amanecer.
- Día.
- Atardecer.
- Noche.

Permitir demostrar los diferentes escenarios durante una
presentación del sistema.

Mantener separado el tema de lectura de la interfaz del
ambiente arquitectónico, incluyendo una opción para sincronizarlos.

==================================================
5. ESCENARIO DIURNO
==================================================

Construir un cielo dinámico con degradados naturales.

Incorporar entre tres y cinco nubes suaves, preferiblemente
mediante texturas transparentes optimizadas o formas SVG
orgánicas de apariencia realista.

Características:

- Diferentes tamaños.
- Diferentes velocidades.
- Opacidad variable.
- Desplazamiento horizontal extremadamente lento.
- Duraciones aproximadas de 90 a 240 segundos.
- Movimiento independiente entre capas.
- Entrada y salida fuera de los límites visibles.
- Sin reinicios perceptibles.

Incorporar pequeñas siluetas oscuras de pájaros volando.

Características:

- Grupos ocasionales de 2 a 5 pájaros.
- Tamaños pequeños y diferentes.
- Trayectorias curvas y naturales.
- Variación de altura y velocidad.
- Aleteo articulado mediante SVG o Canvas.
- Aparición en intervalos aleatorios de 25 a 90 segundos.
- Desaparición fuera de pantalla.
- Mantener escala y perspectiva.
- Evitar que atraviesen visualmente paredes del edificio.

Los pájaros deben parecer aves lejanas observadas desde la calle.

Incorporar opcionalmente movimiento casi imperceptible en la
vegetación y las banderas cuando los recursos permitan aislarlas
correctamente.

==================================================
6. ESCENARIO NOCTURNO
==================================================

Generar un cielo negro profundo con estrellas discretas.

Utilizar Canvas 2D transparente o SVG optimizado.

Características de las estrellas:

- Entre 20 y 70 estrellas dependiendo del área real del cielo.
- Tamaños aproximadamente entre 0.4 y 1.5 píxeles CSS.
- Diferentes intensidades.
- Parpadeo muy lento e independiente.
- Algunas estrellas completamente estáticas.
- Distribución irregular.
- Evitar movimiento constante de todo el firmamento.

Utilizar una máscara para impedir que las estrellas aparezcan
sobre el edificio, los árboles, paredes o ventanas.

ILUMINACIÓN INTERIOR DEL HOTEL

Identificar y delimitar las ventanas reales de la fachada
mediante polígonos SVG siguiendo sus coordenadas.

Crear máscaras independientes para las habitaciones que puedan
encenderse y apagarse.

Aprovechar las texturas nocturnas existentes de las ventanas.
Preparar una variante apagada utilizando las texturas disponibles
y ajustando su luminosidad para integrarlas con la noche.

Las luces deberán tener:

- Amarillo cálido.
- Tonalidades cercanas a 2700–3200 K.
- Diferentes intensidades entre habitaciones.
- Transición suave de encendido y apagado.
- Resplandor interior contenido.
- Iluminación que respete marcos y cortinas.

Mantener aproximadamente entre 25 % y 55 % de habitaciones
iluminadas según el momento de la noche.

Realizar cambios ocasionales, separados por intervalos aleatorios
de 45 a 180 segundos.

La cafetería y recepción pueden conservar una iluminación más
estable según la hora.

Evitar efectos de discoteca, pulsaciones constantes o parpadeos
sincronizados.

IMPORTANTE:

La fachada real del Hotel John Wesley carece de focos decorativos
distribuidos por todo el cuerpo del edificio.

No añadir reflectores, tiras LED exteriores, iluminación ornamental
en las paredes ni focos arquitectónicos inexistentes.

==================================================
7. EFECTO CINEMATOGRÁFICO 2.5D
==================================================

Implementar Multilayer Parallax mediante transformaciones CSS
y requestAnimationFrame.

Movimiento sugerido por profundidad:

- Cielo: 2 px.
- Nubes: 5 px.
- Edificios secundarios: 4 px.
- Hotel: 9 px.
- Vegetación cercana: 16 px.
- Jardín delantero: 22 px.
- Formulario: 0 px.

Normalizar las coordenadas del cursor.

Aplicar interpolación suave independiente de la frecuencia
de refresco para que la cámara tenga una pequeña inercia.

Utilizar transformaciones:

translate3d()
scale()
rotateX()
rotateY()
perspective()

Limitar la inclinación a aproximadamente 0.5–1.5 grados.

La arquitectura debe conservar su rigidez y geometría.

Evitar que la imagen parezca una tarjeta flotante que se dobla
o gira sobre sí misma.

Cuando el cursor abandone la escena, regresar suavemente a
la posición neutral.

Incorporar un efecto Ken Burns muy sutil cuando la escena
permanezca inactiva.

Escala sugerida entre 1.00 y 1.04, con duración de 35 a 60
segundos, evitando recortar el techo o la entrada.

==================================================
8. EXPLORACIÓN INTERACTIVA
==================================================

Implementar un modo opcional llamado "Explorar edificio".

Al activarlo:

- Ocultar suavemente el formulario.
- Reducir el logotipo institucional.
- Permitir zoom mediante rueda del mouse.
- Permitir zoom táctil con dos dedos.
- Permitir desplazamiento mediante arrastre.
- Permitir una inclinación de perspectiva limitada.
- Incorporar botón para restablecer la cámara.
- Incorporar botón para regresar al login.
- Permitir salir mediante Escape.

Limitar el zoom según la resolución efectiva de las texturas,
evitando pixelación excesiva.

Impedir que el usuario pueda desplazar el escenario hasta
mostrar zonas vacías.

No interceptar el desplazamiento normal de la página mientras
el modo de exploración esté desactivado.

No implementar interiores ni navegación por habitaciones.

==================================================
9. LOGIN E IDENTIDAD INSTITUCIONAL
==================================================

Mantener el formulario de credenciales en el sector izquierdo,
ocupando aproximadamente entre el 25 % y 32 % del ancho de
escritorio según la resolución.

El edificio debe conservar protagonismo visual.

Implementar degradados laterales que garanticen la lectura
del formulario sin oscurecer innecesariamente todo el escenario.

Utilizar el logotipo institucional existente con animación
de recorrido luminoso por sus contornos reales.

Mantener una estética institucional premium.

Modo claro:

- Blanco.
- Rojo institucional.
- Gris neutro.
- Transparencias controladas.

Modo oscuro:

- Negro.
- Gris carbón.
- Plata.
- Rojo institucional.

Evitar:

- Exceso de tarjetas.
- Paneles decorativos innecesarios.
- Textos de relleno.
- Neón exagerado.
- Glassmorphism excesivo.
- Elementos flotantes sin función.
- Interfaz genérica de videojuego.

La escena debe transmitir profundidad sin dificultar el
inicio de sesión.

==================================================
10. OPTIMIZACIÓN PARA COMPUTADORAS DE BAJOS RECURSOS
==================================================

Implementar tres niveles de calidad:

CALIDAD ALTA

- Paralaje multicapa.
- Nubes.
- Pájaros.
- Estrellas.
- Ventanas dinámicas.
- Movimiento cinematográfico.
- Animación ambiental completa.

CALIDAD MEDIA

- Paralaje reducido.
- Menor cantidad de partículas.
- Menos nubes.
- Reducción de efectos de resplandor.
- Animaciones ambientales a 30 FPS cuando corresponda.

CALIDAD BAJA

- Fondo diurno o nocturno optimizado.
- Transiciones de opacidad.
- Ventanas con iluminación simplificada.
- Nubes mediante CSS.
- Desactivar inclinación, partículas costosas y movimiento
  continuo innecesario.

Seleccionar automáticamente la calidad mediante mediciones
de rendimiento y permitir su modificación manual.

Guardar la preferencia visual en localStorage.

Implementar:

- Page Visibility API.
- prefers-reduced-motion.
- Cancelación de requestAnimationFrame.
- Limpieza de temporizadores y eventos.
- Carga diferida de recursos secundarios.
- Precarga del escenario correspondiente a la hora actual.
- Limitación del devicePixelRatio de Canvas.
- Suspensión de animaciones al abandonar el login o la portada.
- Uso de referencias de React para animaciones de alta frecuencia.

No actualizar estados React en cada fotograma.

No realizar peticiones HTTP por movimiento del cursor,
partículas, iluminación, tiempo o animaciones.

Todo el procesamiento ambiental deberá ejecutarse localmente
en el navegador.

Objetivos de rendimiento, sujetos a medición:

- Texturas iniciales preferiblemente inferiores a 1 MB.
- Mantener al menos 30 FPS en equipos modestos cuando sea viable.
- Evitar bloqueos perceptibles mientras se escriben credenciales.
- Evitar crecimiento progresivo del consumo de memoria.
- Mantener el login operativo aunque falle la carga gráfica.

==================================================
11. ORGANIZACIÓN DE COMPONENTES
==================================================

Adaptar a la arquitectura existente una estructura modular
similar a la siguiente:

src/
  componentes/
    escenario/
      EscenarioCinematografico.tsx
      CieloDinamico.tsx
      NubesAnimadas.tsx
      AvesAnimadas.tsx
      EstrellasNocturnas.tsx
      EdificioMulticapa.tsx
      IluminacionVentanas.tsx
      CamaraParalaje.tsx
      ControlesExploracion.tsx

  hooks/
    useHoraBolivia.ts
    useAmbienteDinamico.ts
    useParalaje.ts
    useCalidadGrafica.ts

  configuracion/
    escenarios.ts
    iluminacionHotel.ts

  estilos/
    escenario.css
    atmosfera.css

No crear archivos vacíos ni componentes innecesarios.
Reutilizar componentes que ya existan.

==================================================
12. DASHBOARD POSTERIOR AL LOGIN
==================================================

Reutilizar el escenario cinematográfico únicamente en la
portada principal del dashboard, con intensidad visual reducida
cuando existan indicadores y accesos directos superpuestos.

Al navegar hacia expedientes, usuarios, trazabilidad, informes
o administración, detener el motor de animaciones del escenario.

Mantener el rendimiento de las páginas de trabajo documental.

==================================================
13. VERIFICACIÓN Y ENTREGA
==================================================

Implementa directamente los cambios.

Ejecuta las verificaciones disponibles del proyecto.

Comprueba:

- Inicio de sesión.
- Cambio de tema.
- Cambio automático de horario.
- Cambio manual de ambientes.
- Funcionamiento de las luces.
- Movimiento de los pájaros.
- Máscaras del cielo.
- Paralaje.
- Zoom y desplazamiento.
- Restauración de cámara.
- Resoluciones móviles.
- Resoluciones de escritorio.
- Rendimiento con calidad baja.
- Ausencia de peticiones innecesarias al backend.
- Ausencia de errores TypeScript.
- Compilación de producción.

Revisa visualmente el resultado en el navegador si dispones
de herramientas para hacerlo.

Entrega al finalizar un resumen de los archivos modificados,
las optimizaciones realizadas, las pruebas ejecutadas y las
limitaciones que aún existan.

El resultado esperado es una experiencia arquitectónica
cinematográfica, elegante, realista, fluida e interactiva,
con identidad institucional y bajo consumo de recursos.

==================================================
14. RESPONSIVE DESIGN Y EXPERIENCIA MÓVIL ADAPTATIVA
==================================================

Implementar una experiencia completamente responsiva para
computadoras, laptops, tablets y teléfonos móviles, incluyendo
orientación vertical y horizontal.

La experiencia cinematográfica debe conservar su identidad
visual en todos los dispositivos.

Aplicar Mobile First, CSS Grid, Flexbox, Container Queries,
clamp(), unidades relativas y media queries cuando corresponda.

PUNTOS DE ADAPTACIÓN

- 320px a 479px: teléfonos pequeños.
- 480px a 767px: teléfonos grandes.
- 768px a 1023px: tablets.
- 1024px a 1439px: laptops.
- 1440px en adelante: monitores de escritorio.
- 1920px en adelante: pantallas de alta resolución.

==================================================
15. COMPOSICIÓN DEL LOGIN SEGÚN DISPOSITIVO
==================================================

ESCRITORIO:

- Formulario de acceso alineado a la izquierda.
- Escenario arquitectónico a pantalla completa.
- Edificio visible principalmente en el centro y derecha.
- Paralaje mediante movimiento del cursor.
- Logotipo institucional animado.

TABLETS:

- Reducir proporcionalmente el formulario.
- Reposicionar el edificio según el espacio disponible.
- Adaptar la composición según la orientación.
- Mantener accesibles los controles de ambiente y tema.

MÓVILES EN VERTICAL:

- Escenario cinematográfico en la parte superior.
- Destinar aproximadamente entre 35% y 45% de la altura
  visible al escenario, adaptándolo al espacio disponible.
- Mostrar el edificio completo mediante un encuadre específico.
- Mantener visibles el cielo y las ventanas iluminadas.
- Colocar el logotipo institucional sobre la transición entre
  el escenario y el formulario.
- Formulario de acceso en la parte inferior.
- Integrar ambas secciones mediante un degradado vertical
  progresivo hacia blanco o negro según el tema.
- Evitar cortes visuales bruscos.
- Márgenes horizontales entre 16px y 24px.
- Botón de ingresar de ancho completo.
- Permitir desplazamiento vertical cuando sea necesario.

MÓVILES EN HORIZONTAL:

- Utilizar distribución de dos columnas cuando exista espacio.
- Formulario a la izquierda y edificio a la derecha.
- Permitir desplazamiento si la altura es insuficiente.

==================================================
16. ADAPTACIÓN INTELIGENTE DE LAS IMÁGENES
==================================================

Implementar Art Direction mediante recursos adaptativos,
máscaras SVG, picture, srcset y object-position cuando
corresponda.

Evitar aplicar background-size: cover indiscriminadamente
en dispositivos verticales porque podría recortar los
extremos del hotel.

Conservar el edificio completo, su acceso principal, los
torreones, las banderas y las ventanas.

Adaptar el cielo procedural para ocupar el espacio adicional
disponible en pantallas verticales.

Todas las capas del edificio deben compartir el mismo sistema
de coordenadas, escala y proporciones.

Las máscaras de iluminación deben seguir coincidiendo
exactamente con las ventanas al cambiar de resolución.

Utilizar viewBox y preserveAspectRatio en los SVG.

Generar versiones optimizadas de las texturas:

- Móvil: 720px o 960px de ancho.
- Tablet: 1280px de ancho.
- Escritorio: resolución original disponible.

Cargar únicamente los recursos necesarios para cada dispositivo.

==================================================
17. INTERACCIÓN TÁCTIL Y PROFUNDIDAD MÓVIL
==================================================

En dispositivos táctiles adaptar el paralaje del cursor
mediante:

- Desplazamiento táctil suave.
- Movimiento automático cinematográfico de baja intensidad.
- Giroscopio opcional mediante DeviceOrientation API.

Si el navegador requiere autorización para utilizar sensores,
solicitarla únicamente cuando el usuario active explícitamente
la función.

El funcionamiento del login debe ser independiente de los
permisos del giroscopio.

Limitar los movimientos de perspectiva para evitar mareos.

Implementar en el modo Explorar edificio:

- Pellizcar con dos dedos para acercar.
- Separar los dedos para ampliar.
- Arrastrar para desplazarse.
- Doble toque para acercamiento.
- Botón para restaurar la cámara.
- Botón para regresar.

Mantener el desplazamiento normal de la página fuera del
modo exploración.

==================================================
18. TECLADO VIRTUAL Y FORMULARIOS
==================================================

Garantizar que al aparecer el teclado virtual de Android
o iOS:

- El formulario permanezca accesible.
- El campo activo sea visible.
- El botón de ingresar pueda alcanzarse.
- La imagen de fondo no sufra deformaciones.
- El escenario pueda reducirse temporalmente.
- Las animaciones ambientales disminuyan o se suspendan
  mientras el usuario escribe.

Utilizar unidades dvh, svh y VisualViewport cuando corresponda.

Evitar depender exclusivamente de height: 100vh.

Respetar las áreas seguras mediante:

env(safe-area-inset-top)
env(safe-area-inset-bottom)
env(safe-area-inset-left)
env(safe-area-inset-right)

Utilizar:

- Texto de campos de al menos 16px.
- Controles táctiles de al menos 44x44px.
- Autocompletado de usuario y contraseña.
- Botón para mostrar y ocultar contraseña.
- Navegación accesible mediante teclado.
- Indicadores de foco visibles.
- Viewport que permita el zoom de accesibilidad.

==================================================
19. RENDIMIENTO Y AHORRO DE BATERÍA
==================================================

Adaptar automáticamente la complejidad gráfica según las
capacidades y el rendimiento observado del dispositivo.

En móviles:

- Reducir la cantidad de estrellas.
- Reducir la cantidad de nubes.
- Reducir la frecuencia de aparición de aves.
- Limitar la resolución interna del Canvas.
- Priorizar animaciones mediante transform y opacity.
- Reducir el uso de backdrop-filter y desenfoques costosos.
- Suspender animaciones cuando la pestaña pierda visibilidad.
- Respetar prefers-reduced-motion.
- Respetar el ahorro de datos cuando esté disponible.
- Evitar descargar simultáneamente todos los escenarios.
- Evitar el funcionamiento permanente del giroscopio.

Implementar una alternativa visual estática optimizada
cuando el dispositivo presente bajo rendimiento.

El login debe ser funcional inmediatamente, incluso mientras
se cargan los recursos cinematográficos.

==================================================
20. RESPONSIVIDAD DEL SISTEMA COMPLETO
==================================================

Aplicar la adaptación responsive también a las páginas
posteriores al inicio de sesión.

- Sidebar colapsable en tablets.
- Navegación móvil mediante menú desplegable o inferior.
- Dashboard con indicadores reorganizables.
- Gráficos estadísticos adaptativos.
- Tablas con desplazamiento interno o representación
  mediante tarjetas según su contenido.
- Mapas interactivos compatibles con gestos táctiles.
- Paneles laterales convertidos en Bottom Sheets en móviles.
- Visores documentales con zoom táctil.
- Modales adaptados a pantalla completa cuando corresponda.
- Filtros desplegables.
- Carga de documentos desde cámara o galería del teléfono.
- Botones principales fácilmente alcanzables.

Evitar desbordamiento horizontal general de la página.

==================================================
21. PRUEBAS RESPONSIVE OBLIGATORIAS
==================================================

Verificar visualmente las siguientes resoluciones:

320 × 568
360 × 800
390 × 844
412 × 915
768 × 1024
1024 × 768
1366 × 768
1536 × 864
1920 × 1080

Comprobar orientación vertical y horizontal.

Verificar compatibilidad con:

- Chrome Android.
- Safari iOS.
- Firefox.
- Microsoft Edge.
- Chrome escritorio.

Utilizar Playwright si está disponible para comprobar
resoluciones, capturar pantallas y detectar desbordamientos.

Distinguir las pruebas realizadas mediante emulación de las
realizadas en dispositivos físicos.

Comprobar que ningún elemento:

- Se superponga incorrectamente.
- Quede fuera de pantalla.
- Impida escribir credenciales.
- Bloquee botones.
- Deforme el edificio.
- Desplace las luces fuera de sus ventanas.
- Genere barras de desplazamiento innecesarias.

Corregir los problemas encontrados antes de finalizar.

==================================================
22. AÑADIR PWA
==================================================

Implementar compatibilidad PWA mediante vite-plugin-pwa,
si es compatible con la arquitectura existente.

Configurar:

- Manifest de aplicación.
- Iconos institucionales de 192x192 y 512x512.
- Icono maskable.
- Apple Touch Icon.
- Display standalone.
- Colores institucionales.
- Pantalla de carga institucional.
- Instalación en dispositivos compatibles.
- Actualización controlada de versiones.
- Caché de recursos gráficos estáticos y fuentes locales.

Excluir expresamente del almacenamiento en caché del Service
Worker las credenciales, sesiones, tokens, documentos jurídicos,
fotografías privadas y respuestas autenticadas de la API.

Mostrar un estado de conexión comprensible cuando el usuario
pierda acceso a Internet.

Mantener la experiencia cinematográfica compatible con el modo
instalado de la PWA.