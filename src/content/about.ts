// Textos de "El servicio" y "Quién está detrás", escritos por la clienta (diciembre 2026).
// LEXA es la marca; Alexa es la persona.

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const service = {
  eyebrow: 'El servicio',
  // El titular va en dos partes: la segunda se muestra en cursiva
  statement: ['Mucho más que', 'una escapada a la nieve.'],
  intro:
    'Te ayudo a organizar tu experiencia en Sierra Nevada de principio a fin, combinando alojamiento, clases, alquiler de material y recomendaciones locales. Todo con un trato directo, cercano y personalizado.',
  points: [
    {
      tag: 'Apartamentos',
      title: 'Tu hogar en la montaña.',
      // PROVISIONAL: foto de ejemplo (Unsplash) hasta tener las reales
      image: unsplash('1585803114088-cd027272106a'),
      imageAlt: 'Salón con grandes ventanales y paisaje nevado',
      text: 'Una amplia selección de alojamientos de gestión propia y de nuestros colaboradores inmobiliarios. Encuentra el espacio ideal para disfrutar de Sierra Nevada en pareja, con amigos o en familia.',
      cta: 'Ver alojamientos',
      href: '#alojamientos',
    },
    {
      tag: 'Clases a tu medida',
      title: 'Aprende, evoluciona y disfruta.',
      image: unsplash('1772612212594-a75105a10bd4'),
      imageAlt: 'Persona aprendiendo a hacer snowboard en una pista suave',
      text: 'Clases de esquí y snowboard adaptadas a tu nivel, ritmo y objetivos. Tanto si es tu primera vez en la nieve como si quieres perfeccionar tu técnica, te ayudamos a ganar confianza y disfrutar de cada bajada.',
      cta: 'Ver clases',
      href: '#clases',
    },
    {
      tag: 'Trato cercano',
      title: 'Tu persona de confianza en Sierra Nevada.',
      image: unsplash('1703080138499-f1f0dbc7da42'),
      imageAlt: 'Instructora y alumno esquiando con montañas nevadas al fondo',
      text: 'Conocer la estación desde dentro marca la diferencia. Te asesoro antes y durante tu estancia para que aproveches al máximo cada momento, con un único contacto y sin complicaciones.',
      cta: 'Escríbeme',
      href: '#contacto',
    },
  ],
} as const

export const about = {
  eyebrow: 'Quién está detrás',
  // El titular va en dos partes: la segunda se muestra en cursiva
  title: ['Soy Alexa, y la montaña es', 'mi forma de vida.'],
  intro: [
    'Técnica deportiva titulada en snowboard desde 2018, emprendedora y apasionada por los deportes de invierno.',
    'Mi experiencia viviendo y trabajando en Sierra Nevada me ha permitido crear una red de profesionales locales de confianza para ofrecerte un servicio integral: alojamientos, clases de esquí y snowboard, alquiler de material y asesoramiento personalizado.',
    'LEXA nace con el objetivo de compartir mi pasión por la montaña y ayudarte a descubrir Sierra Nevada de una forma auténtica, cercana y personalizada.',
  ],
  portraitCaption: 'Técnica deportiva',
  facts: [
    { value: '2018', suffix: '', label: 'Titulada como técnica deportiva en snowboard' },
    { value: '2', suffix: '', label: 'Modalidades deportivas, esquí y snowboard' },
    { value: '360', suffix: '°', label: 'Servicio integral en la nieve' },
    { value: '100', suffix: '%', label: 'Atención personalizada' },
  ],
} as const
