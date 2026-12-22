import { about } from '@/content/about'
import { site } from '@/content/site'
import { cn } from '@/lib/cn'
import { ParallaxImage } from './ParallaxImage'
import { MaskLine, Reveal } from './Reveal'
import { ArrowRightIcon } from './icons'

// TODO: foto de Alexa (vertical, 4:5). Guardarla en /public/images y poner aquí la ruta.
const portrait: string | null = null

/**
 * "Quién está detrás": retrato vertical a la izquierda; a la derecha el titular,
 * la presentación de Alexa y cuatro datos en números grandes.
 */
export function About() {
  const [lead, highlight] = about.title

  return (
    <section
      id="lexa"
      aria-labelledby="lexa-titulo"
      className="relative flex min-h-svh scroll-mt-[72px] items-center overflow-hidden bg-crema"
    >
      <div className="shell grid items-center gap-14 py-24 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:pb-10 lg:pt-[92px]">
        {/* Retrato */}
        <div className="lg:col-span-5 lg:max-w-[min(100%,calc((100svh-10rem)*0.8))]">
          <div className="relative">
            <ParallaxImage
              src={portrait}
              alt="Alexa, técnica deportiva en snowboard, en Sierra Nevada"
              className="aspect-[4/5] bg-lino"
              strength={6}
              fallback={<PortraitPlaceholder />}
            />
            <p className="eyebrow absolute bottom-5 left-5 text-pizarra">{about.portraitCaption}</p>
          </div>
        </div>

        {/* Texto */}
        <div className="flex flex-col lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="eyebrow text-piedra">{about.eyebrow}</p>
          </Reveal>
          <h2
            id="lexa-titulo"
            className="mt-5 text-balance font-serif text-[clamp(2.1rem,3.6vw,3.5rem)] font-light leading-[1.05] tracking-[-0.02em] text-pizarra"
          >
            <MaskLine>
              {lead} <em className="italic text-lago">{highlight}</em>
            </MaskLine>
          </h2>

          <Reveal delay={0.15} className="mt-6 grid max-w-[68ch] gap-3 leading-relaxed text-piedra">
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <dl className="mt-9 grid grid-cols-2 gap-y-6 border-t border-pizarra pt-6 sm:grid-cols-4">
            {about.facts.map((f, i) => (
              <Reveal
                key={f.label}
                delay={0.25 + i * 0.1}
                y={16}
                className={cn('pr-3', i % 2 === 1 && 'border-l border-pizarra/20 pl-4', i === 2 && 'sm:border-l sm:border-pizarra/20 sm:pl-4')}
              >
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-serif text-[clamp(2.75rem,4vw,4.25rem)] font-light leading-[0.9] tracking-[-0.03em] text-pizarra">
                  {f.value}
                  {f.suffix && <span className="text-lago">{f.suffix}</span>}
                </dd>
                <dd aria-hidden className="mt-3 text-xs leading-snug text-piedra sm:text-sm">
                  {f.label}
                </dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.5} className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
            <a
              href={site.bookingUrl}
              className="group btn btn-primary px-4 sm:px-6"
            >
              <span className="sm:hidden">Reservar</span>
              <span className="hidden sm:inline">Reservar una clase</span>
              <ArrowRightIcon width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#clases"
              className="btn btn-outline px-4 sm:px-6"
            >
              <span className="sm:hidden">Conocer más</span>
              <span className="hidden sm:inline">Conoce las clases</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function PortraitPlaceholder() {
  return (
    <div className="flex size-full flex-col items-center justify-center bg-gradient-to-b from-glaciar/60 via-lino to-lino text-center">
      <svg aria-hidden viewBox="0 0 200 80" className="mb-6 w-1/2 text-nieve/80" fill="currentColor">
        <path d="M0 80 L45 38 L70 55 L105 15 L140 50 L160 36 L200 70 L200 80 Z" />
      </svg>
      <span className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-piedra">Foto de Alexa</span>
    </div>
  )
}
