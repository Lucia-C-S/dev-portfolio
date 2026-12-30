# Instrucciones del proyecto: portfolio editorial

## Objetivo
Portfolio de una estudiante de Ingeniería de Tecnologías de Telecomunicación (Universidade de Vigo, modalidad en inglés). Se enseñará en un congreso de telecomunicaciones, normalmente desde el móvil tras escanear un QR. En 15 segundos debe entenderse quién es, qué hace y cómo contactarla.

## Reglas
- No inventes datos, proyectos, cifras, enlaces ni testimonios. Lo que falte se marca como [PENDIENTE].
- Sin emojis. Sin plantillas ni librerías de componentes.
- Antes de escribir código, presenta un plan (estructura de carpetas y componentes) y espera mi aprobación.
- Trabaja por fases y explica cada decisión técnica relevante.

## Tecnología
- Astro con TypeScript y CSS propio (variables CSS). Sin React ni Tailwind.
- JavaScript solo cuando una interacción lo exija.
- Todo el contenido en `src/content/`, separado del diseño y preparado para español e inglés.
- Fuentes alojadas en el proyecto con Fontsource: Newsreader (titulares) y Archivo (texto). Deben poder cambiarse desde `tokens.css`.

## Dirección de arte: revista
- Colores: papel `#F6F5F0`, tinta `#0E0E0C`. Sin color de acento ni degradados.
- La jerarquía se consigue con tamaño, peso, columnas, filetes finos y espacio en blanco.
- Rejilla de 12 columnas en escritorio y 4 en móvil, con composiciones asimétricas.
- Texto alineado a la izquierda, líneas de menos de 75 caracteres.
- Sin tarjetas redondeadas, sombras ni etiquetas en mayúsculas sobre cada sección.
- Un solo elemento protagonista: la portada tipográfica.

## Estructura (una sola página)
1. Portada: nombre, titular, cargo actual, fotografía y enlace a contacto.
2. Editorial (sobre mí): texto breve con una cita destacada.
3. Reportajes (proyectos): de 2 a 3, cada uno con problema, mi función, tecnología, resultado e imagen. Maquetaciones distintas con los mismos componentes.
4. Trayectoria: SpaceLab, representación estudiantil, congresos, premios y competencias. Sin barras de porcentaje.
5. Contacto: correo, LinkedIn, GitHub y CV en PDF.
6. Pie: créditos, como el colofón de una revista.

## Calidad
- Diseño primero para móvil. Comprobar a 360, 768 y 1440 px.
- HTML semántico, contraste AA, foco visible, navegación por teclado y `prefers-reduced-motion`.
- Animaciones mínimas, solo con `opacity` y `transform`.
- Imágenes optimizadas con `astro:assets` y texto alternativo.
- SEO básico: título, descripción, Open Graph y favicon.
- Objetivo de Lighthouse móvil: 90 o más en todas las categorías.
- No publicar teléfono ni dirección.

## Fases
1. Plan.
2. Estructura, tokens y rejilla.
3. Portada. Parar para revisión.
4. Resto de secciones.
5. Accesibilidad, rendimiento y adaptación a pantallas.
