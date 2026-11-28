/* Textos y datos generales del sitio (sobre mí, contacto, logofolio…). */

export const site = {
  name: 'Guadalupe Alvarado',
  role: 'Diseñadora gráfica',
  url: 'https://guadalupealvarado.vercel.app',
  title: 'Guadalupe Alvarado · Portfolio',
  description:
    'Portfolio de Guadalupe Alvarado, diseñadora gráfica de Tucumán, Argentina: diseño editorial, sistemas visuales, branding, packaging y diseño de redes.',
  email: 'guadalupealvaradofag@gmail.com',
  whatsapp: '5493815970337',
  whatsappLabel: '+54 9 381 597 0337',
  location: 'Tucumán, Argentina',
};

/** Imágenes que aparecen en los mosaicos de la portada. */
export const heroImages: string[] = [
  'ma-tapa',
  'tukma-afiche',
  'hannibal-placas',
  'rango-afiche',
  'story-app',
  'gato-infografia',
  'corcho-h1',
  'madrina-h2',
  'tomas-c2-1',
  'tukma-truck',
  'ma-06',
  'madrina-mockup',
  'rango-foodtruck',
  'corcho-mockup',
  'tomas-c3-1',
  'gato-mockup',
].map((n) => `/portfolio/${n}.webp`);

/** Palabras que rotan en la franja negra «Diseño …». */
export const rotatingWords = [
  'identidades visuales.',
  'suplementos editoriales.',
  'packaging.',
  'sistemas visuales.',
  'campañas.',
  'piezas para redes.',
  'logotipos.',
  'infografías.',
];

export const logos = [
  { src: '/portfolio/logo-trinidad.webp', name: 'Trinidad Terán · nutricionista' },
  { src: '/portfolio/logo-tukma.webp', name: 'Tukma · truck turístico' },
  { src: '/portfolio/logo-rango.webp', name: 'Rango · foodtruck' },
  { src: '/portfolio/logo-saravia.webp', name: 'Saravia · motocafé' },
  { src: '/portfolio/logo-justa.webp', name: 'Justa · bikinis' },
  { src: '/portfolio/logo-henry.webp', name: 'Henry · educación tecnológica' },
];

export const experience: [string, string, string][] = [
  ['2026 — hoy', 'Diseñadora gráfica JR', 'Estudio Punto Com'],
  ['2026 — hoy', 'Diseñadora gráfica JR', 'Estudio SINS'],
  ['2026 — hoy', 'Diseño de redes · freelance', 'Tomás LLC'],
  ['2026', 'Diseño de redes', 'Emiliano Itkin'],
  ['2026', 'Configuración y diseño web', 'Multipaq'],
  ['2025 — 2026', 'Manejo y diseño de redes', 'EpicStudio · EpicStudio PMU · Topomet'],
];

export const education: [string, string, string][] = [
  ['2023 — 2026', 'Lic. en Diseño Gráfico', 'UNSTA · último año'],
  ['2022', 'Educación secundaria completa', 'Colegio Santa Rosa'],
];

/** Piezas del juego de «Sobre mí». kind: 1 = habilidad, 0 = herramienta, 2 = perfil. */
export const chips: [string, 0 | 1 | 2][] = [
  ['Branding', 1],
  ['Diseño editorial', 1],
  ['Packaging', 1],
  ['Identidad visual', 1],
  ['Diseño para redes', 1],
  ['Edición y motion', 1],
  ['Illustrator', 0],
  ['Photoshop', 0],
  ['InDesign', 0],
  ['Premiere Pro', 0],
  ['CapCut', 0],
  ['After Effects', 0],
  ['Creativa', 2],
  ['Organizada', 2],
  ['Comunicativa', 2],
  ['Criterio estético', 2],
  ['Adaptable', 2],
];
