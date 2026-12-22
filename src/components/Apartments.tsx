import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/cn'
import { publishedApartments, type Apartment } from '@/content/apartments'
import { MobileSlider } from './MobileSlider'
import { MaskLine, Reveal } from './Reveal'
import { ArrowRightIcon } from './icons'

/**
 * Alojamientos: cabecera editorial y los apartamentos en una cuadrícula de dos
 * columnas, todos al mismo tamaño para que ninguno destaque sobre otro.
 * Cada tarjeta es una foto a sangre con el texto encima y lleva a su ficha.
 */
export function Apartments() {
  return (
    <section
      id="alojamientos"
      aria-labelledby="alojamientos-titulo"
      className="scroll-mt-[72px] bg-nieve py-24 sm:py-28 lg:py-[120px]"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow text-piedra">Alojamientos</p>
            </Reveal>
            <h2
              id="alojamientos-titulo"
              className="mt-6 font-serif text-[clamp(2.5rem,5.6vw,5.75rem)] font-light leading-[1] tracking-[-0.03em] text-pizarra"
            >
              <MaskLine>Encuentra tu lugar</MaskLine>
              <MaskLine delay={0.1}>
                <em className="italic">en la montaña.</em>
              </MaskLine>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-[52ch] text-lead text-piedra">
              Disponemos de una amplia selección de apartamentos en Sierra Nevada, tanto de gestión directa como a
              través de nuestra red de colaboradores inmobiliarios. Te ayudamos a encontrar el alojamiento que mejor se
              adapte a tus necesidades, presupuesto y forma de disfrutar de la montaña.
            </p>
          </Reveal>
        </div>

        {/* En móvil, slider; desde sm, cuadrícula de dos columnas */}
        <MobileSlider
          label="Apartamentos"
          className="mt-12 sm:mt-16 lg:mt-20"
          gridClassName="sm:grid sm:grid-cols-2 sm:gap-5"
        >
          {publishedApartments.map((apt) => (
            <li key={apt.slug}>
              <ApartmentCard apt={apt} />
            </li>
          ))}
        </MobileSlider>
      </div>
    </section>
  )
}

export function ApartmentCard({ apt, className }: { apt: Apartment; className?: string }) {
  const [cover, second] = apt.images
  const rooms = apt.layout

  return (
    <Link
      to="/apartamentos/$slug"
      params={{ slug: apt.slug }}
      aria-label={`Apartamento ${apt.name}`}
      className={cn(
        'group relative isolate block aspect-[4/5] overflow-hidden rounded-media bg-lino text-nieve sm:aspect-[4/3] lg:aspect-[3/2]',
        className,
      )}
    >
      {/* Foto: al pasar el ratón cambia a la segunda */}
      <img
        src={cover.src}
        alt={cover.alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
      {second && (
        <img
          src={second.src}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full scale-[1.04] object-cover opacity-0 transition-[opacity,transform] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100"
        />
      )}
      {/* Velo oscuro neutro desde abajo, para leer el texto */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(17,19,22,0.85)_0%,rgba(17,19,22,0.72)_32%,rgba(17,19,22,0.48)_58%,rgba(17,19,22,0.18)_80%,rgba(17,19,22,0)_96%)]"
      />

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-5 p-6 sm:p-8">
        <div className="flex flex-col gap-2.5">
          <h3 className="font-serif text-[clamp(2.25rem,3.8vw,3.5rem)] font-normal leading-[0.95]">{apt.name}</h3>
          <p className="text-sm">
            {rooms.join(' · ')} · Hasta {apt.guests} personas
          </p>
        </div>
        <span className="btn btn-light group-hover:bg-crema">
          Ver apartamento
          <ArrowRightIcon width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
