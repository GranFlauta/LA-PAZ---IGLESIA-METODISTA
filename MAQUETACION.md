Realiza una refactorización integral del sistema de diseño
visual del proyecto existente de la Iglesia Evangélica
Metodista en Bolivia (IEMB).

Actúa como Director de Arte Digital, diseñador editorial
institucional, especialista en UX empresarial y desarrollador
Frontend Senior.

Revisa previamente:

./.agents/skills/impeccable/SKILL.md

Referencias institucionales:

https://www.methodist.org.uk/about/history/
https://www.methodist.org.uk/about/other-methodist-websites/
https://www.methodist.org.uk/about/methodist-logos-and-visual-identity/
https://www.methodistlondon.org.uk/
https://nwedmethodists.org.uk/

Analiza su identidad, composición editorial, jerarquía de
contenidos, navegación y tratamiento institucional.

El proyecto es un Sistema de Gestión Documental Jurídica
con OCR y Transformers utilizado principalmente por abogados,
contadores, autoridades eclesiásticas y encargados de
instituciones metodistas.

La interfaz debe transmitir solemnidad, tradición cristiana,
confianza, orden, modernidad y comodidad durante jornadas
prolongadas de trabajo.

==================================================
1. SISTEMA TIPOGRÁFICO GLOBAL
==================================================

Eliminar la apariencia tipográfica genérica actual.

Implementar exclusivamente estas tres familias principales:

CINZEL
- Peso 500 y 600.
- Identidad institucional.
- Nombre de la Iglesia.
- Portada del sistema.
- Encabezados ceremoniales.
- Uso moderado de mayúsculas.
- Letter-spacing entre 0.04em y 0.08em.

SOURCE SERIF 4
- Pesos 400, 500 y 600.
- Títulos principales.
- Encabezados de módulos.
- Títulos de expedientes.
- Informes jurídicos.
- Textos documentales extensos.

SOURCE SANS 3
- Pesos 400, 500, 600 y 700.
- Formularios.
- Botones.
- Menús.
- Tablas.
- Buscadores.
- Alertas.
- Estadísticas.
- Navegación.
- Metadatos.
- Contenido administrativo.

Descargar y alojar las fuentes localmente en formato WOFF2.
Priorizar fuentes variables cuando estén disponibles.
Incluir caracteres españoles, tildes, diéresis y ñ.
Configurar font-display: swap.
Evitar dependencias externas durante la ejecución.

Centralizar las tipografías mediante variables CSS y
configuración de Tailwind compatible con la versión instalada.

--font-institucional: 'Cinzel', serif;
--font-editorial: 'Source Serif 4', serif;
--font-interfaz: 'Source Sans 3', sans-serif;

==================================================
2. JERARQUÍA Y TAMAÑOS
==================================================

Aplicar tamaños fluidos mediante rem y clamp().

Identidad de portada:
23px a 38px, Cinzel 600.

H1:
27px a 34px, Source Serif 4, peso 600.

H2:
22px a 26px, Source Serif 4, peso 600.

H3:
18px a 20px, Source Sans 3, peso 600.

Texto general:
16px, Source Sans 3, peso 400.

Navegación:
16px, peso 500.

Botones:
16px, peso 600.

Inputs:
16px, peso 400.

Tablas:
15px para contenido y 14px para encabezados.

Metadatos y fechas:
14px.

Indicadores numéricos:
26px a 32px, peso 600.

Configurar interlineados:

- Títulos: 1.15 a 1.3.
- Texto general: 1.5 a 1.6.
- Documentación jurídica: 1.65.
- Tablas: 1.4.

Utilizar font-variant-numeric: tabular-nums para importes,
fechas, cantidades, porcentajes y estadísticas alineadas.

==================================================
3. NORMAS DE ESCRITURA
==================================================

Utilizar español formal, natural y comprensible.

Reservar las mayúsculas sostenidas para:

IGLESIA EVANGÉLICA METODISTA EN BOLIVIA
IEMB
Encabezados formales de documentos.
Siglas como OCR, PDF y NIT.

Utilizar capitalización de oración en los módulos:

Gestión documental
Administración de usuarios
Expedientes jurídicos
Documentación pendiente
Historial de movimientos
Estadísticas y desempeño
Configuración del sistema

Botones mediante verbos claros:

Guardar cambios
Subir documento
Consultar expediente
Registrar institución
Generar informe
Ver historial
Iniciar sesión

Evitar capitalizar cada palabra de los títulos.

Conservar tildes en mayúsculas.
Evitar cursivas ornamentales en elementos administrativos.

==================================================
4. PALETA INSTITUCIONAL
==================================================

Crear variables CSS semánticas globales.

TEMA CLARO:

Fondo: #F7F7F5
Superficie: #FFFFFF
Título: #191B20
Texto: #30343B
Texto secundario: #59616C
Rojo institucional: #B51226
Azul institucional: #193657
Bordes: #DADDE1
Dorado ornamental: #896A32

TEMA OSCURO:

Fondo: #101113
Superficie: #191B1E
Título: #F4F4F2
Texto: #DEDFE2
Texto secundario: #AEB4BE
Rojo de acento: #FF6675
Botón principal: #B91830
Azul institucional: #A6C6EB
Bordes: #34383E
Dorado ornamental: #D6BC84

Usar texto blanco en botones principales.

Reservar el rojo para identidad institucional, acciones
principales y determinados estados relevantes.

Utilizar el azul para enlaces y acciones secundarias.

Verificar contraste WCAG AA en ambos temas.

==================================================
5. ELIMINAR EL DISEÑO GENÉRICO DE IA
==================================================

Revisar todos los componentes existentes y eliminar:

- Badges decorativos innecesarios.
- Pills o cápsulas redondeadas con texto.
- Puntos de colores antes de cada palabra.
- Cuadrados decorativos al lado izquierdo de títulos.
- Barras verticales de colores repetitivas.
- Etiquetas flotantes redundantes.
- Tarjetas dentro de otras tarjetas.
- Exceso de sombras.
- Bordes exageradamente redondeados.
- Gradientes morados y azules genéricos.
- Iconos repetidos dentro de recuadros de colores.
- Emojis dentro de la interfaz.
- Textos de relleno generados por IA.
- Encabezados repetidos.
- Descripciones que repitan el título.
- Espacios vacíos excesivos.
- Glassmorphism innecesario en páginas administrativas.

Construir la jerarquía principalmente mediante tipografía,
alineación, contraste, espaciado y líneas divisorias.

El resultado debe recordar una publicación institucional
contemporánea adaptada a un sistema administrativo profesional.

==================================================
6. GEOMETRÍA Y COMPONENTES
==================================================

Aplicar radios de borde moderados:

- Botones: 5px a 6px.
- Inputs: 5px a 6px.
- Contenedores: 6px a 8px.
- Modales: máximo 12px.
- Tablas: 0px a 6px.

Reservar los elementos completamente circulares para
fotografías de perfil y controles que lo justifiquen.

Utilizar bordes de 1px y sombras discretas exclusivamente
cuando exista una necesidad de separación visual.

Implementar una escala de espaciado consistente:

4px, 8px, 12px, 16px, 24px, 32px, 48px y 64px.

Evitar que cada sección tenga su propio recuadro.

==================================================
7. ENCABEZADO INSTITUCIONAL
==================================================

Diseñar un encabezado horizontal elegante y compacto.

Sector izquierdo:

- Logotipo oficial de la IEMB.
- Nombre institucional.
- Identificador del sistema.

Sector central:

- Buscador global cuando corresponda.

Sector derecho:

- Notificaciones.
- Selector de tema.
- Nombre del usuario.
- Rol.
- Menú de perfil.

Altura orientativa:

Escritorio: 68px a 76px.
Móvil: 56px a 64px.

Utilizar una línea divisoria inferior discreta o una línea
institucional roja fina.

Dentro de las páginas administrativas reducir Cinzel a
un tamaño adecuado para el encabezado.

Mantener el protagonismo de los títulos de cada módulo.

==================================================
8. MENÚ DE NAVEGACIÓN
==================================================

Diseñar una navegación lateral limpia.

- Iconos Lucide React de 18px a 20px.
- Grosor uniforme.
- Texto de 16px.
- Separación vertical consistente.
- Agrupación mediante títulos editoriales discretos.
- Estado activo identificable mediante peso tipográfico,
  color institucional y fondo tenue.
- Evitar cápsulas independientes para cada opción.

Mantener una estructura de navegación predecible entre
todos los módulos.

==================================================
9. TABLAS, LISTAS Y VIÑETAS
==================================================

Usar tablas administrativas de apariencia editorial.

- Encabezados en peso 600.
- Separadores horizontales finos.
- Fondo discreto para encabezados.
- Filas de 44px a 56px cuando el contenido lo permita.
- Texto alineado a la izquierda.
- Cantidades e importes alineados a la derecha.
- Fechas con formato consistente.
- Hover mediante cambio sutil de fondo.

Eliminar cápsulas de colores para los estados documentales.

Representar los estados mediante texto legible y, cuando
aporte información, un icono funcional de línea.

Ejemplos:

Aprobado
Pendiente de revisión
Observado
Vencido
Sin documento

Mantener la semaforización documental mediante color,
texto y símbolos accesibles.

Para listas informativas utilizar:

- Viñetas tipográficas convencionales.
- Numeración ordenada para procedimientos.
- Sangrías consistentes.
- Líneas divisorias para listados interactivos.

Evitar círculos, rombos y cuadrados decorativos repetidos
en los encabezados.

==================================================
10. FORMULARIOS
==================================================

Diseñar formularios cómodos para jornadas prolongadas.

- Etiquetas visibles encima de cada campo.
- Texto de etiquetas en peso 500 o 600.
- Inputs de 44px a 48px de altura.
- Bordes discretos.
- Indicador de foco claramente visible.
- Mensajes de error próximos al campo.
- Campos obligatorios identificables.
- Botones de acción jerarquizados.
- Una acción principal visualmente dominante por sección.

Mantener siempre legibles las etiquetas cuando el campo
contenga información.

==================================================
11. INFORMES Y DOCUMENTACIÓN JURÍDICA
==================================================

Aplicar una composición editorial formal.

- Source Serif 4 para encabezados y cuerpo documental.
- Cinzel para identidad institucional.
- Source Sans 3 para tablas y metadatos.
- Márgenes consistentes.
- Separadores horizontales finos.
- Paginación real.
- Jerarquía documental clara.
- Firmas y fechas correctamente alineadas.

La impresión debe utilizar fondo blanco y texto oscuro
independientemente del tema activo.

Conservar los formatos de documentos originales cargados.

==================================================
12. RESPONSIVE DESIGN
==================================================

Adaptar globalmente el sistema a navegadores móviles,
tablets, laptops y monitores grandes.

Utilizar CSS Grid, Flexbox, clamp(), rem y media queries.

MÓVILES:

- Márgenes de 16px.
- Encabezado compacto.
- Identidad institucional abreviada cuando sea necesario.
- Menú lateral desplegable.
- Buscador expandible.
- Títulos H1 de aproximadamente 27px.
- Formularios de una columna.
- Inputs de mínimo 16px.
- Áreas táctiles de mínimo 44x44px.
- Modales adaptables a pantalla completa.
- Tablas con columnas prioritarias y detalle desplegable.
- Desplazamiento horizontal contenido dentro de tablas
  cuando sea imprescindible.
- Filtros mediante panel inferior desplegable.
- Gráficos adaptativos.
- Respeto por las áreas seguras del dispositivo.
- Compatibilidad con teclado virtual.
- Evitar truncar nombres jurídicos importantes.

TABLETS:

- Navegación lateral colapsable.
- Formularios de una o dos columnas.
- Distribución adaptable de estadísticas.

ESCRITORIO:

- Aprovechar el ancho disponible.
- Evitar columnas de lectura excesivamente largas.
- Mantener el contenido administrativo alineado.

Verificar desde 320px hasta 1920px y zoom del navegador
al 200%.

==================================================
13. ANIMACIONES E IDENTIDAD
==================================================

Conservar las experiencias cinematográficas del login
y la portada del dashboard.

En las páginas administrativas utilizar microinteracciones
de 150 a 250 milisegundos.

- Hover.
- Focus.
- Apertura de menús.
- Transición entre páginas.
- Confirmaciones.
- Aparición de modales.

Respetar prefers-reduced-motion.

==================================================
14. IMPLEMENTACIÓN Y VERIFICACIÓN
==================================================

Aplicar este sistema de diseño a TODOS los módulos existentes.

Centralizar colores, tipografías, tamaños, espaciados,
bordes y estados en un sistema de diseño reutilizable.

Revisar especialmente:

- Login.
- Dashboard.
- Explorador territorial.
- Expedientes.
- Visor OCR.
- Gestión documental.
- Usuarios.
- Trazabilidad.
- Informes.
- Estadísticas.
- Perfil.
- Modales.
- Notificaciones.
- Estados vacíos.
- Mensajes de error.

Preservar la lógica de negocio, autenticación, permisos,
datos, rutas y funcionalidades existentes.

Implementar directamente los cambios en el proyecto.

Ejecutar compilación y verificaciones disponibles.
Inspeccionar visualmente las pantallas en ambos temas.
Corregir inconsistencias tipográficas y problemas responsive.

El resultado debe tener identidad propia, apariencia
institucional metodista, elegancia editorial y comodidad
de uso profesional.