# Estándar editorial obligatorio del blog Victoria Maciass

Este documento establece el estándar editorial permanente y obligatorio para planificar, investigar, redactar, revisar y aprobar los **120 artículos** del blog de Victoria Maciass (`https://victoriamaciass.vercel.app/`).

Su propósito es garantizar que cada publicación sea una **guía editorial auténtica, profunda, original, rigurosa, autónoma y útil**, capaz de resolver la necesidad real del lector, en lugar de textos breves limitados a desarrollar cuatro encabezados y acumular listas de consejos genéricos.

---

## 1. Alcance, gobernanza y protección del proyecto

Este estándar aplica de forma **permanente, prioritaria y obligatoria** a los **120 artículos** distribuidos en las seis categorías oficiales del blog (incluidos los seis artículos ya publicados —que deben mantenerse libres de fuentes y atribuciones visibles— y todos los artículos pendientes o de futuras tandas desde su primera redacción, sin necesidad de recibir nuevas instrucciones). Cualquier indicación anterior que recomiende o exija mostrar fuentes, referencias o enlaces externos visibles queda sustituida por este documento.

| Categoría | Ruta | Registros editoriales |
| --- | --- | ---: |
| Mascotas | `/blog/mascotas` | 20 |
| Mente y emociones | `/blog/mente` | 20 |
| Crecimiento personal | `/blog/crecimiento` | 20 |
| Cuerpo y salud | `/blog/cuerpo` | 20 |
| Cocina y recetas | `/blog/cocina` | 20 |
| Manos y misterio | `/blog/manos` | 20 |
| **Total** | | **120** |

### Elementos protegidos que deben respetarse siempre
- Las **seis categorías** y sus **120 registros** en `src/data/blogEditorialRegistry.ts`.
- Los **identificadores (`001`–`120`), títulos, slugs, rutas y relaciones editoriales** aprobados (cualquier modificación requiere instrucción expresa).
- La diferenciación estricta de estados editoriales:
  - `planned`: planificado en el registro central; no enrutable, no visible públicamente, no enlazable.
  - `draft`: borrador interno en revisión; no enrutable, no visible públicamente, no enlazable.
  - `published`: aprobado, completo y publicado en `BLOG_ARTICLES` (`src/data/blogData.ts`) y en `BLOG_EDITORIAL_REGISTRY`.
- Las rutas originales del catálogo de libros (40 fichas, categorías y páginas legales) y sus enlaces comerciales.
- La arquitectura técnica, el sistema SEO centralizado (`src/data/seoRegistry.ts`), el prerenderizado estático (`scripts/prerender.ts`) y la generación de `sitemap.xml`.
- El diseño visual, la navegación, la cabecera y el pie de página existentes.
- Prohibición de introducir CMS, bases de datos, servicios externos, APIs o dependencias innecesarias para gestionar el blog.

### Estado técnico vigente de los artículos
Los bloques de contenido de `BlogContentBlock` (`src/types/blog.ts`) y el renderizado en `src/pages/BlogArticlePage.tsx` admiten `heading2`, `heading3`, `paragraph` (texto plano o `segments` con **enlaces exclusivamente internos**), `list` (ordenada o no ordenada), `table`, `callout` e `image`. La imagen principal (`coverImage`) se renderiza después del párrafo introductorio completo (`intro`) y antes de la tabla de contenidos y el cuerpo. El bloque `relatedLinks` se reserva únicamente para enlaces internos válidos a libros o artículos publicados. **No se utiliza ni debe habilitarse ningún sistema de enlaces externos ni apartados visibles de fuentes o bibliografía en el contenido editorial.**

---

## 2. Extensión y profundidad editorial

La extensión de cada artículo debe responder a la complejidad real del tema y a lo que necesita el lector para comprenderlo y aplicarlo. **No existe una longitud rígida idéntica para todos**, pero sí rangos obligatorios de referencia:

- **Artículos normales:** objetivo orientativo de **1.500 a 2.200 palabras**.
- **Temas complejos, técnicos o que requieren explicar procedimientos detallados:** entre **1.800 y 2.500 palabras** cuando esté editorialmente justificado.
- **Temas concretos y de alcance limitado:** podrán ser más breves, pero deberán explicar por completo el asunto y **justificar editorialmente** por qué una extensión menor resulta suficiente.
- **Umbral insuficiente:** no se considera aceptable un artículo de **700 a 1.000 palabras** cuando el tema requiere claramente mayor desarrollo, contexto, ejemplos o precauciones.
- **Prohibición de relleno:** queda prohibido añadir texto vacío, repeticiones, introducciones largas, preguntas frecuentes forzadas o apartados artificiales para alcanzar una cifra de palabras.

**Criterio rector:** cada artículo debe ofrecer suficiente profundidad para que el lector pueda comprender el asunto y tomar decisiones prácticas sin tener que saltar continuamente a otras páginas en busca de explicaciones básicas.

---

## 3. Contenido y estructura adaptativa de cada artículo

No existe una plantilla rígida de cuatro `H2`. Cada artículo incorporará **únicamente los apartados que su tema necesite**, organizados en un orden lógico de lectura.

Cuando corresponda al tema, un artículo deberá desarrollar:

1. **Contexto:** explicar el problema, la situación o la necesidad concreta que origina la búsqueda del lector.
2. **Causas y fundamentos:** explicar por qué sucede, cómo funciona o qué factores intervienen.
3. **Desarrollo práctico:** explicar qué puede hacer el lector, cómo hacerlo paso a paso y en qué orden.
4. **Ejemplos y situaciones:** ilustrar cómo aplicar las explicaciones en circunstancias distintas y realistas.
5. **Decisiones y alternativas:** exponer qué opciones existen, cuándo conviene cada una y qué limitaciones presentan.
6. **Errores habituales:** identificar fallos concretos y explicar cómo detectarlos o evitarlos.
7. **Comprobaciones:** indicar cómo valorar si una medida, ajuste o procedimiento está funcionando.
8. **Limitaciones y precauciones:** señalar qué no puede garantizarse, qué riesgos reales existen y cuándo conviene recurrir a ayuda profesional.
9. **Conclusión:** sintetizar las decisiones y acciones verdaderamente importantes, sin limitarse a repetir los encabezados.

### Reglas de jerarquía y formato
- Utilizar `H2` para los bloques principales y `H3` para desglosar cuestiones específicas dentro de un bloque.
- No limitar artificialmente el número de encabezados cuando la claridad del contenido requiera subdividirlo.
- **Evitar listas interminables:** combinar explicaciones en prosa bien desarrollada, ejemplos concretos, procedimientos ordenados, **tablas comparativas** cuando aporten claridad real y **listas breves** solo cuando faciliten la lectura o el repaso.
- No encadenar párrafos de una sola frase sin motivo ni convertir todo el artículo en bloques de viñetas.

---

## 4. Investigación interna, rigor editorial y prohibición de fuentes visibles

Esta sección establece una **norma permanente y prioritaria** para los 120 artículos del blog (tanto los ya publicados como los que se redacten en futuras tandas).

### Prohibición absoluta de fuentes visibles en los artículos
Los artículos publicados **no deben mostrar fuentes, referencias bibliográficas ni atribuciones institucionales**. El contenido visible para el lector debe ser un **texto editorial autónomo, natural y original**.

Queda **estrictamente prohibido** incluir en cualquier parte del contenido visible (párrafos, encabezados, tablas, listas, pies de imagen, recuadros informativos, conclusiones o cualquier otro componente):

- **Enlaces externos** de cualquier clase.
- **Nombres de universidades, organismos o instituciones** utilizados como atribución de una afirmación.
- **Expresiones de atribución** como *«según»*, *«de acuerdo con»* o *«tal como explica»* seguidas de una institución, universidad, publicación o fuente.
- **Citas bibliográficas** (autores, años, revistas científicas, códigos normativos o títulos de manuales utilizados como cita).
- **Notas al pie** de fuentes o referencias.
- **Apartados titulados** *«Fuentes»*, *«Fuentes y referencias»*, *«Bibliografía»* o equivalentes.
- **Bloques de enlaces a documentación externa**.

**No se permite trasladar las fuentes al final del artículo: deben desaparecer por completo de la presentación editorial.**

### Investigación interna y rigor obligatorio
La prohibición de mostrar fuentes **no** significa que los artículos puedan redactarse sin investigar. La investigación debe realizarse **antes** de redactar cada artículo, utilizando las fuentes exclusivamente como **material de contraste interno**, nunca como contenido visible para el lector.

Jerarquía de fuentes válidas **para investigación interna**:
1. Organismos públicos y administraciones oficiales.
2. Universidades y servicios de extensión universitaria.
3. Publicaciones científicas y estudios originales revisados por pares.
4. Asociaciones profesionales y sociedades científicas reconocidas.
5. Documentación técnica de fabricantes especializados, cuando el tema lo requiera.
6. Organizaciones de referencia en seguridad, salud laboral y prevención.

**Fuentes no válidas como fundamento interno principal:** otros blogs, artículos de opinión o webs generalistas que repiten información sin respaldo primario contrastable.

### Reglas de rigor y redacción autónoma
- **No inventar** datos, estadísticas, recomendaciones técnicas, estudios, porcentajes ni afirmaciones científicas.
- **Verificación real del contenido:** comprobar que la información contrastada internamente respalda de verdad la afirmación (un código HTTP `200` por sí solo no demuestra rigor documental).
- Si una afirmación no puede sostenerse con suficiente rigor, debe **matizarse, corregirse o eliminarse**.
- Conservar siempre la información útil y las precauciones necesarias (salud, animales, alimentación y seguridad), **redactándolas de forma natural y propia**, sin atribuirlas públicamente a una institución.
  - *No permitido:* «Las orientaciones de [universidad/organismo] insisten en combinar el manejo del estiércol con ventilación constante».
  - *Editorial correcto:* «La ventilación debe combinarse con una gestión adecuada del estiércol y de la cama, ya que renovar el aire no sustituye la limpieza y el control de la humedad».

### Aplicación permanente a los 120 artículos
- **Artículos ya publicados (`001`, `021`, `041`, `061`, `081`, `101`):** mantener revisados y completamente libres de fuentes, enlaces externos y atribuciones institucionales visibles.
- **Artículos pendientes (los 114 registros en estado `planned` dentro del rango `001`–`120`, incluidas las futuras tandas):** aplicar estas reglas **desde su primera redacción** de forma automática, sin necesidad de recibir nuevas instrucciones.

---

## 5. Política permanente de enlaces internos

Los **únicos enlaces permitidos** dentro del contenido editorial de un artículo son:

**A. Enlaces internos a libros de Victoria Maciass.**
Deben conducir a las páginas internas correspondientes del catálogo y estar relacionados de forma natural con el tema tratado.

**B. Enlaces internos a otros artículos del blog.**
Solo se permiten cuando el destino existe, está en estado **`published`** y aporta información genuinamente complementaria al punto mencionado.

### Reglas obligatorias de enlazado
- **Nunca** enlazar artículos en estado `planned` o `draft`, ni rutas inexistentes.
- **No inventar rutas ni enlaces**; comprobar siempre que el destino existe en `BLOG_EDITORIAL_REGISTRY` (en estado `published`) o en el catálogo real de libros.
- **Sin cuotas mínimas forzadas:** no añadir enlaces artificiales para cumplir una cantidad concreta.
- **No enlazar por mera coincidencia de categoría:** debe existir relación temática real.
- **No repetir innecesariamente** el mismo enlace dentro del cuerpo del artículo.
- Utilizar **textos de enlace descriptivos y naturales**, integrados allí donde resulten útiles para el lector.
- **Prohibición absoluta de enlaces externos** dentro del cuerpo editorial (en párrafos, listas, tablas, recuadros, pies de imagen o cierres).
- Conservar intactas las **relaciones editoriales aprobadas** en `BLOG_EDITORIAL_REGISTRY`, aunque parte de sus destinos continúen temporalmente en estado `planned` y permanezcan ocultos hasta su publicación.
- Los enlaces a libros deben **complementar** el artículo con naturalidad; nunca interrumpirlo ni convertirlo en un anuncio comercial.

---

## 6. Originalidad y valor editorial

Cada artículo debe tener una aportación propia y una función claramente diferenciada dentro del blog y del catálogo.

### Prácticas prohibidas
- Reescribir superficialmente artículos de otras páginas web.
- Parafrasear descripciones comerciales de Amazon u otras plataformas.
- Reproducir, resumir o reformular los índices de los libros de Victoria Maciass.
- Repetir el mismo contenido en distintos artículos cambiando únicamente el título o ejemplos menores.
- Insertar párrafos genéricos intercambiables que podrían encajar en cualquier artículo.
- Inventar experiencias personales, pruebas realizadas, testimonios o credenciales profesionales atribuidas a Victoria Maciass.
- Introducir afirmaciones grandilocuentes, promesas absolutas o exageraciones sin respaldo.

### Comprobación previa obligatoria
Antes de redactar cualquier artículo, identificar de forma explícita:
1. Qué necesidad concreta del lector resuelve este artículo.
2. Qué información propia aporta que **no** esté ya cubierta por otros artículos del blog ni por las fichas de libros del catálogo.

Los artículos deben **complementar** el catálogo de libros, nunca competir con él mediante duplicación de contenido.

---

## 7. SEO editorial

El posicionamiento orgánico debe ser consecuencia directa de la calidad, estructura y claridad del contenido, nunca de la manipulación del texto.

Cada artículo debe:
- Responder con precisión a una **intención de búsqueda concreta**.
- Presentar un **título específico** y una **introducción clara** que anticipe qué encontrará y resolverá el lector.
- Emplear con naturalidad el tema principal y sus términos semánticamente relacionados.
- Organizar la lectura mediante **encabezados descriptivos** pensados para personas, no para buscadores.
- Incorporar una **tabla de contenidos con anclas funcionales** cuando la extensión y el número de apartados lo justifiquen.
- Integrar **enlaces internos pertinentes** exclusivamente a libros del catálogo o artículos publicados del blog (sin enlaces externos ni referencias visibles).
- Ofrecer contenido diferenciado respecto al resto del blog y del catálogo.
- Evitar la **repetición artificial de palabras clave** (*keyword stuffing*).
- Evitar títulos, subtítulos o encabezados redactados únicamente para encajar un término de búsqueda.

### Prohibición de métricas inventadas y promesas
- No inventar volúmenes de búsqueda, dificultad de palabras clave, posiciones actuales, estimaciones de tráfico ni previsiones de posicionamiento.
- No prometer indexación, aparición en fragmentos destacados ni resultados concretos en Google.

---

## 8. Rigor específico en salud, bienestar, animales, alimentación y seguridad

Los contenidos que puedan incidir en la salud o la seguridad de personas o animales exigen el máximo nivel de prudencia y verificación.

### Salud y bienestar
- No diagnosticar ni prescribir tratamientos, fármacos ni protocolos terapéuticos individuales.
- No presentar recomendaciones generales como soluciones médicas.
- No prometer curaciones, prevención garantizada ni resultados específicos.
- Diferenciar con claridad la información divulgativa de la recomendación clínica.
- Indicar cuándo procede consultar con profesionales sanitarios y distinguir molestias cotidianas de señales de alarma.

### Animales y mascotas
- No recomendar medicamentos, dosis ni tratamientos veterinarios sin fundamento riguroso y sin advertir la necesidad de valoración veterinaria.
- Contrastar la información en la **investigación interna previa** con referencias veterinarias o de extensión universitaria fiables, sin citarlas ni enlazarlas en el texto publicado.
- No presentar una recomendación general (instalaciones, alimentación, manejo) como válida indistintamente para cualquier animal, edad, clima o entorno.

### Alimentación y cocina
- Diferenciar claramente entre organización doméstica, preparación culinaria y conservación segura.
- Verificar temperaturas, tiempos de refrigeración/congelación y procedimientos de seguridad alimentaria cada vez que se mencionen.
- Utilizar organismos oficiales de seguridad alimentaria **únicamente como referencia interna de contraste**, sin mencionarlos ni enlazarlos como atribución visible.

### Manualidades, velas y otras actividades físicas
- Explicar con transparencia los riesgos reales (incendio, quemaduras, sobrecalentamiento de envases, vapores o intoxicación).
- No recomendar procedimientos improvisados ni atajos inseguros.
- Contrastar internamente con instrucciones de seguridad de fabricantes especializados y organismos reconocidos, redactando las advertencias de forma propia y directa sin citas institucionales visibles.

---

## 9. Estilo y calidad de redacción

### Cualidades exigidas
- **Natural, clara y profesional.**
- **Didáctica**, evitando tono académico innecesario o jerga sin explicar.
- **Cercana**, sin exageraciones comerciales ni tono promocional.
- **Específica**, con explicaciones concretas que aporten valor real en cada párrafo.
- **Variada en estructura y ritmo**, evitando que todos los artículos parezcan generados por la misma plantilla.
- **Comprensible** para lectores sin formación especializada.

### Recursos y fórmulas prohibidos o a evitar
- Introducciones que simplemente repiten el título con otras palabras.
- Clichés y frases vacías (como *«en el mundo actual»*, *«es importante destacar»*, *«hoy en día»*, *«en conclusión»*).
- Conclusiones que se limitan a enumerar los encabezados ya leídos.
- Repeticiones de una misma idea con ligeros cambios de redacción.
- Exceso de viñetas o listas donde debería haber explicación desarrollada.
- Párrafos de una sola frase encadenados artificialmente.
- Secciones de preguntas frecuentes añadidas únicamente para inflar la extensión.
- Frases que prometen resultados garantizados sin fundamento.

---

## 10. Lista de comprobación editorial obligatoria (control de calidad)

**Ningún artículo podrá considerarse terminado ni pasar a estado `published` si incumple cualquiera de los puntos siguientes.** Superar una compilación técnica o disponer de metadatos SEO correctos **no** equivale a aprobación editorial.

- [ ] **Necesidad resuelta:** responde completamente a la intención de búsqueda y necesidad real del lector, sin obligarle a buscar explicaciones básicas fuera del artículo.
- [ ] **Extensión y profundidad justificadas:** cumple el rango orientativo acorde a la complejidad del tema (1.500–2.200 palabras; 1.800–2.500 en temas complejos/procedimentales; o menor con justificación editorial explícita), sin relleno.
- [ ] **Estructura adaptativa:** usa únicamente los apartados necesarios con jerarquía clara `H2`/`H3`, sin plantillas rígidas, combinando prosa desarrollada, ejemplos, procedimientos, tablas (cuando aporten claridad) y listas breves.
- [ ] **Originalidad verificada:** aporta valor diferenciado respecto a otros artículos del blog y a las fichas de libros; no copia, parafrasea índices ni incluye experiencias o credenciales inventadas.
- [ ] **Investigación y rigor internos:** todas las afirmaciones técnicas, científicas, sanitarias, veterinarias, alimentarias o de seguridad han sido contrastadas internamente con fuentes fiables (no solo por HTTP `200`), sin inventar datos, estadísticas ni afirmaciones, y matizando o eliminando todo lo que no esté suficientemente respaldado.
- [ ] **Sin fuentes visibles ni enlaces externos:** el contenido visible (párrafos, encabezados, tablas, listas, pies de imagen, recuadros y conclusiones) carece por completo de enlaces externos, nombres de universidades/organismos/instituciones como atribución, expresiones como «según… / de acuerdo con… / tal como explica…» seguidas de una fuente, citas bibliográficas, notas al pie y apartados de fuentes, referencias o bibliografía.
- [ ] **Enlazado interno permitido y seguro:** solo contiene enlaces internos naturales a libros de Victoria Maciass o a artículos publicados (`published`) que aporten valor complementario, sin cuotas mínimas forzadas, sin enlazar artículos `planned` o `draft`, sin rutas inventadas y sin enlaces externos.
- [ ] **Seguridad y rigor temático:** cumple las reglas específicas de salud/bienestar, animales, alimentación o seguridad física; no realiza diagnósticos, promesas sin base ni recomendaciones inseguras.
- [ ] **SEO editorial natural:** título específico, introducción útil, tabla de contenidos con anclas funcionales cuando la extensión lo justifique, encabezados descriptivos, sin repetición artificial de palabras clave y sin métricas ni promesas de posicionamiento inventadas.
- [ ] **Redacción revisada:** tono natural, claro y variado; sin clichés vacíos, exceso de viñetas, párrafos artificiales, preguntas frecuentes de relleno, errores ortográficos/gramaticales ni explicaciones ambiguas.
- [ ] **Integración técnica respetada:** conserva ID, categoría, título, slug y ruta aprobados en `BLOG_EDITORIAL_REGISTRY`, sin exponer identificadores internos en el texto visible y sin alterar elementos protegidos del proyecto.
- [ ] **Aprobación explícita de estado:** solo se cambia a `published` en ambos registros (`BLOG_EDITORIAL_REGISTRY` y `BLOG_ARTICLES`) tras superar la revisión editorial completa y la validación técnica correspondiente.
