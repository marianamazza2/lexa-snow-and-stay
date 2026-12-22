// Textos de la sección "Clases", escritos por la clienta (diciembre 2026).
// Fotos de Unsplash (licencia libre), se sustituirán por las reales.

const unsplash = (id: string, w = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const classesIntro = {
  eyebrow: 'Clases',
  // El titular se muestra en dos líneas; la segunda en cursiva
  titleLines: ['Cada bajada,', 'una nueva conquista.'],
  text: 'No importa tu edad ni tu experiencia. Nuestras clases están diseñadas para que aprendas de forma progresiva, ganes seguridad y descubras lo divertido que puede ser deslizarte por la nieve.',
}

export type ClassMode = {
  id: string
  /** Nombre de la clase: etiqueta sobre la foto */
  name: string
  /** Primera frase, encima del título */
  hook: string
  title: string
  text: string
  image: string
  imageAlt: string
}

export const classModes: ClassMode[] = [
  {
    id: 'snow-iniciacion',
    name: 'Iniciación al snowboard',
    hook: 'Snowboard desde cero.',
    title: 'Tu primera tabla, tu primera aventura.',
    text: 'Aprende los fundamentos del snowboard, desde el equilibrio y el control de los cantos hasta tus primeros giros. Una experiencia divertida y progresiva para comenzar con confianza y seguridad.',
    image: unsplash('1772612212594-a75105a10bd4'),
    imageAlt: 'Persona aprendiendo a hacer snowboard en una pista suave',
  },
  {
    id: 'snow-perfeccionamiento',
    name: 'Perfeccionamiento de snowboard',
    hook: 'Lleva tu snowboard al siguiente nivel.',
    title: 'Más técnica, más confianza, más libertad.',
    text: 'Mejora tu postura, perfecciona tus giros, trabaja el carving y adquiere recursos técnicos para desenvolverte con mayor fluidez en diferentes pendientes y condiciones de nieve.',
    image: unsplash('1771271949519-d807aa88a7b8'),
    imageAlt: 'Snowboarder trazando una curva en la pista',
  },
  {
    id: 'snow-freestyle',
    name: 'Iniciación al freestyle',
    hook: 'Descubre tu lado más creativo.',
    title: 'La montaña es tu terreno de juego.',
    text: 'Iníciate en el mundo del freestyle aprendiendo trucos básicos, pequeños saltos, flat tricks y los fundamentos para comenzar a disfrutar del snowpark de forma progresiva y segura.',
    image: unsplash('1776789472329-2766e6f4ee17'),
    imageAlt: 'Snowboarder saltando bajo un cielo azul despejado',
  },
  {
    id: 'ski-iniciacion',
    name: 'Iniciación al esquí',
    hook: 'Esquí desde cero.',
    title: 'Tus primeros pasos hacia grandes bajadas.',
    text: 'Aprende a deslizarte, controlar la velocidad, frenar y realizar tus primeros giros. Clases adaptadas a tu ritmo para disfrutar de la nieve desde el primer día.',
    image: unsplash('1703080138499-f1f0dbc7da42'),
    imageAlt: 'Dos personas esquiando con montañas nevadas al fondo',
  },
]

// `title` es la etiqueta corta de las pestañas en móvil
export const howItWorks = [
  { title: 'Elige', text: 'Elige tu modalidad, nivel y objetivos.' },
  { title: 'Contacta', text: 'Contacta con nosotros y organizamos tus clases.' },
  { title: 'Disfruta', text: 'Equípate y empieza a disfrutar de la montaña.' },
]

export const classesCta = {
  hook: 'Las mejores aventuras empiezan con un primer paso.',
  title: 'Nos vemos en la nieve.',
  text: 'Ya sea tu primera experiencia en la montaña o tu próxima aventura, estoy aquí para ayudarte a hacerla inolvidable. Tú pones las ganas, nosotros organizamos el resto.',
  image: unsplash('1685694590593-a0fe68b8d9b4', 2000),
}
