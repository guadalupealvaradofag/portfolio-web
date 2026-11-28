# Portfolio · Guadalupe Alvarado

Portfolio web hecho con **Next.js (App Router) + TypeScript + Tailwind CSS**.
Es un sitio **100 % estático**: no tiene base de datos ni servidor. Vercel lo publica gratis.

Dirección prevista: **https://guadalupealvarado.vercel.app**

---

## 1. Qué necesitás instalar (una sola vez)

1. **Node.js 20.9 o más nuevo** (versión LTS): https://nodejs.org
   Para comprobarlo, abrí una terminal y escribí `node -v`. Tiene que decir `v20.9` o un número mayor.
2. **Git**: https://git-scm.com (o **GitHub Desktop**: https://desktop.github.com, que es más fácil).
3. Una cuenta en **GitHub**: https://github.com
4. Una cuenta en **Vercel**: https://vercel.com. Entrá con «Continue with GitHub» así quedan conectadas.

> En Windows la terminal puede ser **PowerShell** o la terminal de **VS Code** (Terminal › New Terminal).

---

## 2. Instalar el proyecto

1. Descomprimí la carpeta `portfolio-guadalupe-alvarado`.
2. Abrí una terminal **dentro de esa carpeta**. En VS Code: Archivo › Abrir carpeta, y después Terminal › New Terminal.
3. Escribí:

```bash
npm install
```

Tarda uno o dos minutos la primera vez. Crea la carpeta `node_modules` (no la toques ni la subas a GitHub).

---

## 3. Verlo en tu computadora

```bash
npm run dev
```

Abrí **http://localhost:3000** en el navegador. Cada cambio que guardes se ve al instante.
Para frenar el servidor, apretá `Ctrl + C` en la terminal.

Para probar la versión final, igual a la que publica Vercel:

```bash
npm run build
npm start
```

`npm run build` genera la carpeta `out/` con el sitio listo, y `npm start` la muestra en el navegador.

---

## 4. Cómo está organizado

```
portfolio-guadalupe-alvarado/
├── app/
│   ├── layout.tsx        ← título, descripción y datos para Google y redes (SEO)
│   ├── page.tsx          ← arma la página con todas las secciones
│   ├── globals.css       ← todos los estilos del portfolio
│   ├── icon.png          ← favicon
│   ├── apple-icon.png    ← ícono para iPhone
│   └── favicon.ico
├── components/           ← cada sección de la página
│   ├── Header.tsx            barra fija de arriba
│   ├── Hero.tsx              portada con mosaicos y firma
│   ├── Intro.tsx             «Piezas que no solo son estéticas…»
│   ├── RotatingWords.tsx     franja «Diseño …» con palabras que rotan
│   ├── ContentsIndex.tsx     índice desplegable
│   ├── WorksGrid.tsx         grilla de trabajos con filtros
│   ├── Logofolio.tsx         logos en movimiento
│   ├── About.tsx             sobre mí
│   ├── SkillsPlayground.tsx  juego de piezas para arrastrar
│   ├── Contact.tsx           contacto y pie de página
│   ├── ProjectOverlay.tsx    ficha de cada proyecto
│   ├── Gallery.tsx           galerías (carruseles, sabores, video…)
│   ├── RevealObserver.tsx    animación de aparición al hacer scroll
│   └── openProject.ts
├── data/
│   ├── projects.ts       ← ⭐ TUS TRABAJOS (lo único que vas a tocar seguido)
│   └── site.ts           ← textos generales: contacto, experiencia, logos…
├── public/
│   ├── og.jpg            ← imagen que aparece al compartir el link
│   └── portfolio/        ← ⭐ TODAS LAS IMÁGENES
├── next.config.mjs       ← configuración de sitio estático
├── package.json
└── README.md
```

---

## 5. Agregar un trabajo nuevo

### Paso 1: subí la imagen

Copiá la imagen a `public/portfolio/`. Usá un nombre **sin espacios, sin tildes y en minúscula**, por ejemplo:

```
public/portfolio/cafe-raiz-portada.jpg
```

Sirven `.jpg`, `.png` y `.webp`. Exportala a unos **1600 px de ancho**: con eso se ve nítida y carga rápido.

### Paso 2: sumá el trabajo a `data/projects.ts`

Abrí `data/projects.ts` y, dentro del array `projects`, agregá un objeto nuevo (al final, antes del `];`).

**Versión mínima** (solo lo obligatorio):

```ts
  {
    order: 10,
    title: 'Café Raíz',
    description: 'Identidad para una cafetería de especialidad en Tucumán.',
    category: 'branding',
    image: '/portfolio/cafe-raiz-portada.jpg',
  },
```

**Versión completa** (con ficha, galería y link):

```ts
  {
    order: 10,
    title: 'Café Raíz',
    description: 'Identidad para una cafetería de especialidad en Tucumán.',
    category: 'branding',
    image: '/portfolio/cafe-raiz-portada.jpg',
    hoverImage: '/portfolio/cafe-raiz-vasos.jpg',
    link: 'https://www.behance.net/...',
    detail: 'Segundo párrafo con más detalle del proceso.',
    subtitle: 'Branding · Cafetería',
    type: 'Freelance',
    duration: '2 meses',
    client: 'Café Raíz',
    year: 2026,
    difficulty: 3,
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      { type: 'image', src: '/portfolio/cafe-raiz-portada.jpg', caption: 'Mockup' },
      {
        type: 'pair',
        items: [
          { src: '/portfolio/cafe-raiz-vasos.jpg', caption: 'Vasos' },
          { src: '/portfolio/cafe-raiz-bolsa.jpg', caption: 'Bolsa' },
        ],
      },
    ],
  },
```

Guardá el archivo y el trabajo aparece en la grilla, en el índice y con su ficha.

### Qué significa cada campo

| Campo | ¿Obligatorio? | Para qué sirve |
|---|---|---|
| `title` | Sí | Nombre del trabajo |
| `description` | Sí | Bajada principal (en negrita itálica en la ficha) |
| `category` | Sí | `'editorial'`, `'sistemas'`, `'branding'` o `'redes'` |
| `image` | Sí | Portada. Siempre empieza con `/portfolio/` |
| `order` | Sí | Posición en la grilla (1 = primero) |
| `link` | No | Link externo; aparece un botón «Ver proyecto ↗» |
| `alt` | No | Texto alternativo de la portada (si falta, usa el título) |
| `slug` | No | Nombre en la URL (`/#cafe-raiz`). Si falta, se arma solo con el título |
| `hoverImage` | No | Imagen que aparece al pasar el mouse por la tarjeta |
| `detail` | No | Segundo párrafo de la ficha |
| `subtitle` | No | Subcategoría (ej. «Branding · Cafetería») |
| `type`, `duration`, `client`, `year` | No | Datos de la ficha (Tipo, Duración, Para, Año) |
| `difficulty` | No | Del 1 al 5 (los puntitos) |
| `tools` | No | Programas usados |
| `gallery` | No | Imágenes de la ficha. Si no la ponés, se muestra la portada |

### Tipos de bloque para `gallery`

| `type` | Qué muestra | Ejemplo |
|---|---|---|
| `image` | Una imagen a todo el ancho | `{ type: 'image', src: '/portfolio/x.jpg', caption: 'Afiche' }` |
| `pair` | Dos imágenes lado a lado | `{ type: 'pair', items: [{ src: '…' }, { src: '…' }] }` |
| `stories` | Historias verticales en fila | `{ type: 'stories', caption: 'Historias', items: ['/portfolio/h1.jpg', '…'] }` |
| `slider` | Carrusel para deslizar | `{ type: 'slider', variant: 'instagram', caption: 'Carrusel', items: [{ src: '…' }] }` (`variant: 'spread'` para páginas dobles) |
| `video` | Video | `{ type: 'video', poster: '/portfolio/x.jpg', src: '/portfolio/video.mp4' }` |
| `flavors` | Selector de variantes con frente y dorso | Mirá el ejemplo de Rango en `projects.ts` |

> **Si algo no anda**, casi siempre es una coma o una comilla que falta. La terminal donde corre `npm run dev` te dice el archivo y la línea.

---

## 6. Poner el video de Hannibal dentro de la página

1. Copiá el video a `public/portfolio/hannibal.mp4` (nombre exacto, sin espacios).
2. En `data/projects.ts`, buscá el proyecto `hannibal` y, en el bloque `video`, sacale las `//` a esta línea:

```ts
        src: '/portfolio/hannibal.mp4',
```

Listo: el video se reproduce en la ficha. Mientras no lo hagas, el botón abre el video en Google Drive.
(GitHub acepta archivos de hasta 100 MB; el video pesa unos 29 MB, así que no hay problema).

---

## 7. Cambiar textos, foto o logos

- **Contacto, experiencia, educación, logos, palabras que rotan:** `data/site.ts`
- **Tu foto:** reemplazá `public/portfolio/foto-guadalupe.webp` por otra con el **mismo nombre** (ideal: vertical 4:5).
- **Textos de Intro y Sobre mí:** `components/Intro.tsx` y `components/About.tsx`
- **Título y descripción para Google:** `data/site.ts` (`title` y `description`)
- **Imagen al compartir el link (WhatsApp, redes):** `public/og.jpg` (1200 × 630 px)

---

## 8. Subir el proyecto a GitHub

### Opción fácil: GitHub Desktop

1. Abrí GitHub Desktop e iniciá sesión con tu cuenta.
2. **File › Add local repository…** y elegí la carpeta del proyecto.
   Si te dice que no es un repositorio, tocá **«create a repository»**.
   - Name: `portfolio`
   - Dejá «Git ignore» en *None* (el proyecto ya trae su `.gitignore`).
3. Tocá **Commit to main** (abajo a la izquierda). En «Summary» escribí, por ejemplo, `Primera versión`.
4. Tocá **Publish repository**. Podés dejarlo privado (Vercel lo puede leer igual).

### Opción con comandos

1. En github.com, tocá **New repository**, ponele `portfolio` y crealo **vacío** (sin README).
2. En la terminal, dentro de la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Primera versión del portfolio"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/portfolio.git
git push -u origin main
```

(Cambiá `TU-USUARIO` por tu usuario de GitHub).

---

## 9. Publicar en Vercel

1. Entrá a https://vercel.com/new.
2. En **Import Git Repository**, elegí el repo `portfolio` y tocá **Import**.
   (Si no aparece, tocá «Adjust GitHub App Permissions» y dale acceso al repo).
3. En **Project Name** escribí: `guadalupealvarado`
   Eso define la dirección **guadalupealvarado.vercel.app**.
4. **Framework Preset:** tiene que decir **Next.js** (lo detecta solo). No cambies nada más.
5. Tocá **Deploy** y esperá uno o dos minutos. Al terminar, tocá **Visit**.

**Si la dirección ya está ocupada**, Vercel te asigna otra (por ejemplo `guadalupealvarado-abc123.vercel.app`).
Podés cambiarla en **Settings › Domains › Edit** y probar otra, como `guadalupealvarado-portfolio.vercel.app`.
⚠️ **Antes de imprimir los QR, confirmá cuál es tu dirección final.** Los QR tienen que apuntar a esa.

### Actualizar la página después

Cada vez que cambies algo:
- **GitHub Desktop:** escribí un resumen, **Commit to main** y **Push origin**.
- **Comandos:** `git add .`, después `git commit -m "Agrego trabajo nuevo"` y después `git push`.

Vercel lo detecta solo y en uno o dos minutos la web queda actualizada. **El link y los QR no cambian.**

---

## 10. Links directos a cada proyecto (para QR)

Cada trabajo se abre con su propio link, agregando `#` y su `slug`:

| Proyecto | Link |
|---|---|
| Portfolio completo | https://guadalupealvarado.vercel.app |
| MA | https://guadalupealvarado.vercel.app/#ma |
| El gato persa | https://guadalupealvarado.vercel.app/#gato-persa |
| Tukma | https://guadalupealvarado.vercel.app/#tukma |
| McDonald’s × Hannibal | https://guadalupealvarado.vercel.app/#hannibal |
| Story | https://guadalupealvarado.vercel.app/#story |
| Rango | https://guadalupealvarado.vercel.app/#rango |
| Tomás LLC | https://guadalupealvarado.vercel.app/#tomas-llc |
| Corcho Bar | https://guadalupealvarado.vercel.app/#corcho-bar |
| La Madrina | https://guadalupealvarado.vercel.app/#la-madrina |

---

## 11. Problemas comunes

| Problema | Solución |
|---|---|
| `npm` no se reconoce | Instalá Node.js y **cerrá y volvé a abrir** la terminal. |
| La imagen no aparece | Revisá que la ruta empiece con `/portfolio/` y que el nombre sea idéntico (mayúsculas, extensión `.jpg`/`.webp`). |
| Error rojo al guardar `projects.ts` | Falta una coma `,` entre objetos o una comilla `'`. Mirá la línea que indica el error. |
| En Vercel falla el deploy | Abrí el deploy y mirá «Build Logs». Corré `npm run build` en tu compu: el error suele ser el mismo y ahí es más fácil verlo. |
| Cambié algo y no se ve online | ¿Hiciste *Commit* **y** *Push*? En Vercel, en «Deployments», tiene que aparecer uno nuevo. |

---

Diseño y contenido: Guadalupe Alvarado · 2026
