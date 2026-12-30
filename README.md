# Portfolio

Portfolio editorial de una estudiante de Ingeniería de Tecnologías de
Telecomunicación. Está construido con Astro, TypeScript y CSS propio.

## Estado

La portada y el resto de secciones están implementados en español e inglés.
El nombre, la fotografía, los proyectos y los datos personales aún no se han
proporcionado y permanecen como `[PENDIENTE]`.

La experiencia incluye una barra de progreso de lectura, navegación adhesiva
con sección activa, entradas mínimas de contenido y un enlace «saltar al
contenido». Los movimientos usan únicamente opacidad y transformación y se
desactivan con `prefers-reduced-motion`.

## Requisitos

- Node.js 22.23.4 o posterior.
- npm 9.6.5 o posterior.

## Probar en local

Desde la carpeta del proyecto, instala las dependencias y arranca el servidor:

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección que muestra Astro, normalmente <http://localhost:4321/>.
La página en español está en `/` y la inglesa en `/en/`. El servidor recarga la
página al guardar cambios. Para detenerlo, pulsa `Ctrl+C` en la terminal.

En otras terminales donde `npm` esté disponible como comando, puedes usar
`npm` en lugar de `npm.cmd`.

## Comprobaciones

```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

`check` revisa los diagnósticos de Astro y TypeScript; `build` genera el sitio
estático en `dist/`; `preview` sirve esa compilación localmente.

Para revisar el diseño adaptable, usa las herramientas de desarrollo del
navegador y comprueba ambas páginas a 360, 768 y 1440 px. Prueba también la
navegación con teclado, el foco visible y la opción de movimiento reducido del
sistema. Los textos están separados del diseño en
`src/content/es/portfolio.ts` y `src/content/en/portfolio.ts`.

No se han añadido imágenes ni datos de contacto reales. Cuando se proporcionen
las fotografías, se integrarán y optimizarán con `astro:assets`. La URL pública
y una imagen Open Graph también quedan pendientes; por eso aún no se definen
`og:url` ni `og:image`.
