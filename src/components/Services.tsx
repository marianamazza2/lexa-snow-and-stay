import { service } from '@/content/about'
import { MobileSlider } from './MobileSlider'
import { Reveal } from './Reveal'
import { ScrollWords } from './ScrollWords'
import { ArrowRightIcon } from './icons'

/**
 * "El servicio": titular grande alineado a la izquierda (la segunda parte en
 * cursiva), el texto y los tres servicios en tarjetas: en móvil, un slider; en
 * escritorio, en fila.
 */
export function Services() {
  const [lead, end] = service.statement

  return (
    <section id="servicio" aria-labelledby="servicio-titulo" className="bg-nieve py-24 sm:py-28 lg:py-[120px]">
      <div className="shell">
        {/* Cabecera */}
        <Reveal>
          <p className="eyebrow text-piedra">{service.eyebrow}</p>
        </Reveal>
        <h2
          id="servicio-titulo"
          className="mt-8 max-w-[16ch] text-balance font-serif text-[clamp(2.6rem,6.2vw,5.75rem)] font-light leading-[1.02] tracking-[-0.025em] text-pizarra lg:max-w-[22ch]"
        >
          <ScrollWords text={lead} /> <ScrollWords text={end} className="italic text-lago" />
        </h2>
        <Reveal delay={0.1} className="mt-8 max-w-3xl text-lead text-piedra sm:mt-10">
          <p>{service.intro}</p>
        </Reveal>

        {/* Los tres servicios: tarjetas */}
        <MobileSlider
          label="Servicios"
          className="mt-12 sm:mt-20 lg:mt-24"
          gridClassName="sm:grid sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          {service.points.map((point) => (
            <li key={point.title}>
              <a
                href={point.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-escarcha bg-nieve"
              >
                <div className="relative isolate aspect-[16/10] overflow-hidden bg-lino">
                  <img
                    src={point.image}
                    alt={point.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <span className="text-sm font-semibold text-lago">{point.tag}</span>
                  {/* Reserva dos líneas para que los textos empiecen a la misma altura */}
                  <h3 className="mt-1.5 text-balance font-serif sm:min-h-[2.2em] text-[clamp(1.5rem,1.85vw,2.1rem)] leading-[1.1] text-pizarra">
                    {point.title}
                  </h3>
                  <p className="mb-6 mt-2.5 leading-relaxed text-piedra">{point.text}</p>
                  <span className="btn btn-primary mt-auto self-start group-hover:bg-accion-hover">
                    {point.cta}
                    <ArrowRightIcon width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </MobileSlider>
      </div>
    </section>
  )
}
