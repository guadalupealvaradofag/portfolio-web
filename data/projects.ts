/* =====================================================================
   TRABAJOS DEL PORTFOLIO
   ---------------------------------------------------------------------
   Para sumar un trabajo nuevo:
   1. Subí la imagen a /public/portfolio/ (ej: public/portfolio/mi-trabajo.jpg).
   2. Agregá un objeto al array `projects` de abajo.

   Lo único obligatorio es: title, description, category, image y order.
   Todo lo demás (ficha, galería, link) es opcional: si no lo ponés,
   la página lo resuelve sola.
   ===================================================================== */

/** Las categorías del índice. La clave es la que usás en `category`. */
export const categories = {
  editorial: { num: '02', label: 'Diseño editorial' },
  sistemas: { num: '03', label: 'Sistemas visuales' },
  branding: { num: '04', label: 'Branding y packaging' },
  redes: { num: '05', label: 'Diseño de redes' },
} as const;

export type Category = keyof typeof categories;

/** Bloques que puede tener la galería de un proyecto. */
export type GalleryBlock =
  /** Una imagen a todo el ancho. */
  | { type: 'image'; src: string; caption?: string; alt?: string }
  /** Dos imágenes lado a lado. */
  | { type: 'pair'; items: { src: string; caption?: string; alt?: string }[] }
  /** Fila de historias verticales (9:16). */
  | { type: 'stories'; caption?: string; items: string[] }
  /** Carrusel que se desliza. `spread` = páginas dobles, `instagram` = posteos. */
  | {
      type: 'slider';
      variant: 'spread' | 'instagram';
      caption: string;
      items: { src: string; caption?: string; alt?: string }[];
    }
  /** Video: `src` = archivo en /public (se reproduce en la página); `href` = link externo. */
  | { type: 'video'; poster: string; src?: string; href?: string; title?: string }
  /** Posteos de Instagram (con carrusel para deslizar). */
  | {
      type: 'instagram';
      caption?: string;
      account: { name: string; avatar: string };
      posts: { slides: string[]; text?: string }[];
    }
  /** Posteos de Instagram dentro de un solo celular, para pasar de a uno. */
  | {
      type: 'postPlayer';
      caption?: string;
      text?: string;
      account: { name: string; avatar: string };
      posts: { slides: string[]; text?: string }[];
    }
  /** Historias de Instagram dentro de un celular, con avance automático. */
  | { type: 'storyPlayer'; caption?: string; text?: string; account: { name: string; avatar: string }; items: string[] }
  /** Revista para hojear con animación. `pages` en orden: tapa, interiores…, contratapa. */
  | { type: 'book'; caption?: string; pages: string[] }
  /** Selector de variantes (ej: sabores) con frente y dorso. */
  | {
      type: 'flavors';
      caption?: string;
      flavors: { label: string; front: string; back: string }[];
    };

export interface Project {
  /* --- Obligatorios --- */
  /** Nombre del trabajo. */
  title: string;
  /** Bajada principal (se muestra en negrita itálica en la ficha). */
  description: string;
  /** Una de: 'editorial' | 'sistemas' | 'branding' | 'redes'. */
  category: Category;
  /** Imagen de portada, ruta dentro de /public (ej: '/portfolio/mi-trabajo.jpg'). */
  image: string;
  /** Orden en la grilla (1 = primero). */
  order: number;

  /* --- Opcionales --- */
  /** Link externo (Behance, web del cliente…). Aparece como botón en la ficha. */
  link?: string;
  /** Texto alternativo de la portada. Si falta, se usa el título. */
  alt?: string;
  /** Identificador para la URL (#slug). Si falta, se arma con el título. */
  slug?: string;
  /** Imagen que aparece al pasar el mouse por la tarjeta. */
  hoverImage?: string;
  /** Segundo párrafo de la ficha. */
  detail?: string;
  /** Subcategoría (ej: 'Diseño editorial · Suplemento'). */
  subtitle?: string;
  /** Ficha técnica. */
  type?: string; // Tipo de proyecto
  duration?: string;
  client?: string; // Para
  year?: number;
  difficulty?: 1 | 2 | 3 | 4 | 5;
  tools?: string[];
  /** Galería del proyecto. Si falta, se muestra la portada sola. */
  gallery?: GalleryBlock[];
}

const p = (name: string) => `/portfolio/${name}.webp`;
const corcho = { name: 'Corcho Café & Cerveza', avatar: p('corcho-avatar') };
const madrina = { name: 'La Madrina Apart Hotel', avatar: p('madrina-avatar') };

export const projects: Project[] = [
  {
    order: 1,
    slug: 'ma',
    title: 'MA',
    category: 'editorial',
    subtitle: 'Diseño editorial · Suplemento',
    image: p('ma-portada'),
    hoverImage: p('ma-06'),
    description:
      'Un suplemento editorial que recorre la cultura japonesa desde sus tradiciones, sus formas de habitar y sus expresiones artísticas.',
    detail:
      'Diseñé el sistema completo de la publicación: cabecera, retícula, jerarquías tipográficas, tapa, contratapa e interiores. La fotografía en blanco y negro y un único rojo de acento marcan el ritmo de lectura.',
    type: 'Académico',
    duration: '+1 mes',
    client: 'Cátedra de Editorial',
    year: 2026,
    difficulty: 4,
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    gallery: [
      {
        type: 'book',
        caption: 'Hojeá el suplemento',
        pages: Array.from({ length: 12 }, (_, k) => p(`ma-libro-${String(k + 1).padStart(2, '0')}`)),
      },
      { type: 'image', src: p('ma-portada'), caption: 'Imagen ilustrativa' },
    ],
  },
  {
    order: 2,
    slug: 'gato-persa',
    title: 'El gato persa',
    category: 'editorial',
    subtitle: 'Diseño editorial · Infografía',
    image: p('gato-mockup'),
    hoverImage: p('gato-infografia'),
    description:
      'Una infografía de divulgación sobre una de las razas felinas más reconocidas, pensada con el formato de una revista.',
    detail:
      'Reúne origen e historia, anatomía, evolución, temperamento, ciclo de vida, genética y salud. El desafío fue jerarquizar mucha información en una sola lámina para que pueda leerse en distintos niveles.',
    type: 'Académico',
    duration: '+1 mes',
    client: 'Cátedra de Editorial',
    year: 2026,
    difficulty: 4,
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      { type: 'image', src: p('gato-mockup'), caption: 'Infografía · mockup' },
      {
        type: 'image',
        src: p('gato-infografia'),
        caption: 'Ploteo · tocá la imagen para verla en grande',
      },
    ],
  },
  {
    order: 3,
    slug: 'tukma',
    title: 'Tukma',
    category: 'sistemas',
    subtitle: 'Sistema visual · Turismo',
    image: p('tukma-truck'),
    hoverImage: p('tukma-afiche'),
    description:
      'Identidad para un servicio turístico hop-on hop-off por los Valles Calchaquíes, con dos recorridos: la Ruta del Vino y la Ruta del Artesano.',
    detail:
      'El sistema parte del logotipo y de una paleta bordó, naranja y verde oliva, y se aplica en cada punto de contacto con el visitante: el ploteo del camión, la folletería, el mapa, la señalética de paradas, las pulseras de acceso y la app.',
    type: 'Académico',
    duration: '2 meses',
    client: 'Cátedra de Proyectual 6',
    year: 2026,
    difficulty: 4,
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      { type: 'image', src: p('tukma-truck'), caption: 'Truck turístico' },
      {
        type: 'pair',
        items: [
          { src: p('tukma-ploteo'), caption: 'Ploteo' },
          { src: p('tukma-afiche'), caption: 'Afiche' },
        ],
      },
      {
        type: 'pair',
        items: [
          { src: p('tukma-senaletica'), caption: 'Señalética' },
          { src: p('tukma-pulseras'), caption: 'Pulseras' },
        ],
      },
      { type: 'image', src: p('tukma-mapa'), caption: 'Folleto · mapa de la Ruta del Vino' },
      {
        type: 'pair',
        items: [
          { src: p('tukma-folleto'), caption: 'Folleto' },
          { src: p('tukma-folleto-2'), caption: 'Folleto y app' },
        ],
      },
      {
        type: 'pair',
        items: [
          { src: p('tukma-truck-frente'), caption: 'Truck · frente' },
          { src: p('tukma-truck-atras'), caption: 'Truck · atrás' },
        ],
      },
    ],
  },
  {
    order: 4,
    slug: 'hannibal',
    title: 'McDonald’s × Hannibal',
    category: 'sistemas',
    subtitle: 'Sistema visual · Campaña',
    image: p('hannibal-placas'),
    hoverImage: p('hannibal-menu'),
    description:
      'Una campaña para una colaboración ficticia entre una marca y un personaje: una edición especial de Halloween de McDonald’s × Hannibal Lecter.',
    detail:
      'La propuesta construye una estética oscura, teatral y gastronómica, con luz cálida, sombras intensas, texturas gastadas y una puesta en escena de cena elegante.',
    type: 'Académico',
    duration: '1 mes',
    client: 'Cátedra de Medios 4',
    year: 2025,
    difficulty: 3,
    tools: ['Illustrator', 'Photoshop', 'After Effects'],
    gallery: [
      {
        type: 'video',
        poster: p('hannibal-menu'),
        title: 'Ver la campaña en video',
        // Cuando subas el video a /public/portfolio/hannibal.mp4, descomentá la línea de abajo
        // y se va a reproducir directamente en la página:
        // src: '/portfolio/hannibal.mp4',
        href: 'https://drive.google.com/file/d/1isDj69mmFaGBFiLOL7HPhH3QvIPB646D/view',
      },
      { type: 'image', src: p('hannibal-placas'), caption: 'Mockup · placas para Instagram' },
      { type: 'image', src: p('hannibal-menu'), caption: 'Menú edición limitada' },
    ],
  },
  {
    order: 5,
    slug: 'story',
    title: 'Story',
    category: 'sistemas',
    subtitle: 'Sistema visual · Pictogramas',
    image: p('story-app'),
    hoverImage: p('story-pictogramas'),
    description:
      'Una propuesta de aplicación educativa que cuenta la historia de distintos personajes y períodos de forma visual e interactiva.',
    detail:
      'El trabajo se centró en una serie de pictogramas que recorre la historia, de la prehistoria a la era espacial, con una misma lógica de construcción: formas geométricas, rasgos mínimos y el mismo peso visual en cada figura.',
    type: 'Académico',
    duration: '1 mes',
    client: 'Cátedra de Proyectual 4',
    year: 2024,
    difficulty: 2,
    tools: ['Illustrator'],
    gallery: [
      { type: 'image', src: p('story-app'), caption: 'Pantallas de la app' },
      {
        type: 'image',
        src: p('story-pictogramas'),
        caption: 'Serie completa · de la prehistoria a la era espacial',
      },
    ],
  },
  {
    order: 6,
    slug: 'rango',
    title: 'Rango',
    category: 'branding',
    subtitle: 'Branding · Packaging',
    image: p('rango-portada'),
    hoverImage: p('rango-foodtruck'),
    description:
      'Identidad para una marca gastronómica de consumo urbano y take away, pensada para un foodtruck.',
    detail:
      'El trabajo incluyó naming, logotipo, sistema gráfico y packaging, aplicados a vasos, bolsas de envío, papel envoltorio y al propio foodtruck. Una trama de líneas en blanco y negro hace reconocible la marca en cualquier soporte, y cada sabor de papas suma su propio color.',
    type: 'Académico',
    duration: '+1 mes',
    client: 'Cátedra de Proyectual 6',
    year: 2026,
    difficulty: 4,
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      {
        type: 'flavors',
        caption: 'Papas fritas · elegí un sabor',
        flavors: [
          { label: 'Finas hierbas', front: p('rango-hierbas-a'), back: p('rango-hierbas-b') },
          { label: 'Tomate y albahaca', front: p('rango-tomate-a'), back: p('rango-tomate-b') },
          { label: 'Picante ahumado', front: p('rango-picante-a'), back: p('rango-picante-b') },
        ],
      },
      { type: 'image', src: p('rango-foodtruck'), caption: 'Foodtruck' },
      { type: 'image', src: p('rango-bolsa'), caption: 'Bolsa de envío · frente y dorso' },
      {
        type: 'pair',
        items: [
          { src: p('rango-vaso-frio-1'), caption: 'Vaso frío' },
          { src: p('rango-vaso-frio-2'), caption: 'Vaso frío · café helado' },
        ],
      },
      {
        type: 'pair',
        items: [
          { src: p('rango-vaso-cafe-1'), caption: 'Vaso de café con faja' },
          { src: p('rango-vaso-cafe-2'), caption: 'Vaso de café' },
        ],
      },
      {
        type: 'pair',
        items: [
          { src: p('rango-afiche'), caption: 'Afiche publicitario' },
          { src: p('rango-latas'), caption: 'Cervezas' },
        ],
      },
      {
        type: 'pair',
        items: [
          { src: p('rango-envoltorio'), caption: 'Envoltorio' },
          { src: p('rango-portada'), caption: 'Imagen ilustrativa' },
        ],
      },
    ],
  },
  {
    order: 7,
    slug: 'tomas-llc',
    title: 'Tomás LLC',
    category: 'redes',
    subtitle: 'Redes sociales · Economía',
    image: p('tomas-mockup'),
    hoverImage: p('tomas-c1-1'),
    description:
      'Carruseles para Instagram de un abogado que asesora a emprendedores sobre estructuras LLC.',
    detail:
      'Cada pieza traduce temas legales y financieros en pocas slides: títulos en mayúscula, una palabra clave resaltada en celeste, íconos lineales y fondos negros o fotográficos, según el objetivo.',
    type: 'Freelance',
    duration: '—',
    client: 'Tomás LLC',
    year: 2026,
    difficulty: 2,
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      { type: 'image', src: p('tomas-mockup'), caption: 'Mockup' },
      {
        type: 'slider',
        variant: 'instagram',
        caption: 'Carrusel para Instagram · deslizá',
        items: [1, 2, 3, 4, 5].map((k) => ({ src: p(`tomas-c1-${k}`), alt: `Slide ${k}` })),
      },
      {
        type: 'slider',
        variant: 'instagram',
        caption: 'Carrusel para Instagram · deslizá',
        items: [1, 2, 3, 4, 5, 6].map((k) => ({ src: p(`tomas-c2-${k}`), alt: `Slide ${k}` })),
      },
      {
        type: 'slider',
        variant: 'instagram',
        caption: 'Carrusel para Instagram · deslizá',
        items: [1, 2, 3, 4, 5, 6].map((k) => ({ src: p(`tomas-c3-${k}`), alt: `Slide ${k}` })),
      },
    ],
  },
  {
    order: 8,
    slug: 'corcho-bar',
    title: 'Corcho Bar',
    category: 'redes',
    subtitle: 'Redes sociales · Bar',
    image: p('corcho-mockup'),
    hoverImage: p('corcho-h2'),
    description:
      'Piezas para Instagram de Corcho Café & Cerveza, un bar de Tucumán donde conviven el café de la mañana, la cerveza tirada y las pizzas de la noche.',
    detail:
      'Diseño posteos y carruseles a partir de la planificación mensual y los textos del copywriter. El desafío es mostrar las dos caras del lugar, día y noche, sin perder una identidad reconocible, juvenil y descontracturada.',
    type: 'Freelance',
    duration: '—',
    client: 'Corcho Bar × Estudio Punto Com',
    year: 2026,
    difficulty: 2,
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      { type: 'image', src: p('corcho-mockup'), caption: 'Mockup' },
      {
        type: 'postPlayer',
        caption: 'Posteos',
        text: 'Los carruseles del mes en un solo feed: tocá la pantalla o usá las flechas para pasar de slide en slide.',
        account: corcho,
        posts: [
          {
            slides: [1, 2, 3, 4, 5].map((k) => p(`corcho-post-dia-${k}`)),
            text: 'Un día entero en Corcho: del desayuno de las 8 a la pizza con cerveza de la noche.',
          },
          { slides: [p('corcho-post-after-1')], text: 'El after office también es en Corcho.' },
          {
            slides: [1, 2].map((k) => p(`corcho-post-findeano-${k}`)),
            text: '¿Dónde festejamos el cierre de año? Obvio en Corcho.',
          },
        ],
      },
      {
        type: 'storyPlayer',
        caption: 'Historias',
        text: 'Una selección de las historias del mes: menú del día, promos, reservas y la vida del bar de la mañana a la noche. Tocá la pantalla para avanzar o mantenela apretada para pausar.',
        account: corcho,
        items: Array.from({ length: 12 }, (_, k) => p(`corcho-story-${String(k + 1).padStart(2, '0')}`)),
      },
    ],
  },
  {
    order: 9,
    slug: 'la-madrina',
    title: 'La Madrina',
    category: 'redes',
    subtitle: 'Redes sociales · Hotelería',
    image: p('madrina-mockup'),
    hoverImage: p('madrina-h3'),
    description:
      'Piezas para Instagram para La Madrina, un apart hotel de alta gama en Tafí del Valle.',
    detail:
      'Cada pieza parte de la planificación del copywriter y busca transmitir calma, paisaje y una estética cuidada. El sistema combina Gotham, Baskerville Display y una script para los destacados. Cada posteo es distinto al anterior, pero todos responden a la misma identidad.',
    type: 'Freelance',
    duration: '—',
    client: 'La Madrina × Estudio Punto Com',
    year: 2026,
    difficulty: 2,
    tools: ['Illustrator', 'Photoshop'],
    gallery: [
      { type: 'image', src: p('madrina-mockup'), caption: 'Mockup' },
      {
        type: 'postPlayer',
        caption: 'Posteos',
        text: 'Una selección de carruseles y posteos en un solo feed: tocá la pantalla o usá las flechas para pasar de slide en slide.',
        account: madrina,
        posts: [
          {
            slides: [1, 2, 3, 4].map((k) => p(`madrina-post-detalles-${k}`)),
            text: 'Hay detalles que capaz no buscabas, pero que suman cuando llegás.',
          },
          {
            slides: [1, 2].map((k) => p(`madrina-post-vacaciones-${k}`)),
            text: '¿Ya pensaste dónde vas a pasar tus vacaciones?',
          },
          { slides: [p('madrina-post-todolisto')], text: 'Todo listo para tu estadía.' },
          { slides: [p('madrina-post-todo')], text: 'Esto es todo lo que necesitás.' },
          {
            slides: [p('madrina-post-grupo-1'), p('madrina-post-grupo-5')],
            text: 'Viajar en grupo también puede ser cómodo.',
          },
        ],
      },
      {
        type: 'storyPlayer',
        caption: 'Historias',
        text: 'Una selección de historias: la serie de aparts, promociones del fin de semana largo, beneficios para huéspedes y el cierre del mes. Tocá la pantalla para avanzar o mantenela apretada para pausar.',
        account: madrina,
        items: Array.from({ length: 12 }, (_, k) => p(`madrina-story-${String(k + 1).padStart(2, '0')}`)),
      },
    ],
  },

  // ---------------------------------------------------------------
  // EJEMPLO para copiar: sacale las // del principio de cada línea.
  //
  // {
  //   order: 10,
  //   title: 'Mi trabajo nuevo',
  //   description: 'Una línea que cuente de qué se trata.',
  //   category: 'branding',
  //   image: '/portfolio/mi-trabajo-nuevo.jpg',
  //   link: 'https://www.behance.net/...', // opcional
  // },
  // ---------------------------------------------------------------
];

/* ----------------- Utilidades (no hace falta tocar) ----------------- */

export function slugOf(project: Project): string {
  if (project.slug) return project.slug;
  return project.title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Los trabajos ordenados por `order`. Usá siempre esta lista. */
export const sortedProjects: Project[] = [...projects].sort((a, b) => a.order - b.order);
