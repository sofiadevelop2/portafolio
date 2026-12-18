# Portafolio · Sofía De León

Sitio personal con mis proyectos, mi forma de trabajar con IA, habilidades y formación.
Hecho con **Next.js (App Router)** y exportado como sitio estático.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir http://localhost:3000.

Para generar la versión final (queda en la carpeta `out/`):

```bash
npm run build
```

## Cómo está organizado

```text
app/
  layout.js                 estructura común: fuentes, encabezado, pie y metadatos
  page.js                   página de inicio, armada por secciones
  proyectos/[slug]/page.js  una página por proyecto, generada al compilar (SSG)
  not-found.js              página 404
  globals.css               estilos: tokens, componentes, secciones y responsive
components/                 piezas reutilizables (tarjetas, portada, íconos, contacto)
datos/                      todo el contenido del sitio
  perfil.js                 nombre, título, presentación y medios de contacto
  proyectos.js              proyectos destacados y prácticas
  trayectoria.js            habilidades, formación y método de trabajo con IA
lib/proyectos.js            búsqueda de un proyecto y navegación entre casos
public/capturas/            imágenes de los proyectos
```

El contenido está separado del diseño: para agregar un proyecto o cambiar un texto
se edita solo la carpeta `datos/`, sin tocar los componentes.

## Cómo publicarlo en Vercel

El sitio está publicado en https://sofia-de-leon.vercel.app y el código vive en
https://github.com/sofiadevelop2/portafolio.

Para publicar una nueva versión, desde la carpeta del proyecto:

```bash
npx vercel --prod
```

Vercel detecta Next.js solo. La primera vez pide iniciar sesión (`npx vercel login`)
y crear el proyecto; después recuerda la configuración.

## Decisiones

- **Exportación estática** (`output: "export"`): no necesita servidor, carga rápido
  y se puede publicar en cualquier hosting.
- **Fuentes con `next/font`**: se descargan al compilar y se sirven desde el mismo sitio.
- **Estilo editorial**: papel crema, tinta negra y cuatro pasteles (rosa, lila, salvia y
  manteca) definidos como variables CSS; cada proyecto tiene su tono. Tipografías
  Bricolage Grotesque, Caveat y Space Mono, y garabatos dibujados en SVG.
- **Accesibilidad**: HTML semántico, enlace para saltar al contenido, foco visible,
  textos alternativos en las imágenes y respeto por la preferencia de reducir movimiento.
