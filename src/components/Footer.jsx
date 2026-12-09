import { Link } from 'react-router-dom'
import { CalendarCheck, Mail, MapPin, Phone, Truck, Wallet } from 'lucide-react'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'
import { BrandLogo } from './BrandMark'
import { NAV_LINKS } from '../data/site'
import { useCatalog } from '../context/CatalogContext'
import { whatsappEnquiryLink } from '../lib/orders'
import { money } from '../lib/format'

/**
 * The maison footer: a reassurance strip with thin line icons (as at Pierre
 * Hermé and Poilâne), quiet columns between hairlines, and the name set very
 * large across the foot of the page (as at Du Pain et des Idées and Poilâne).
 * Everything the strip claims comes from the bakery's own settings.
 */
export default function Footer() {
  const { brand, contact, hours, fulfilment, categories } = useCatalog()
  const year = new Date().getFullYear()
  const instagramUrl = contact.instagramUrl || `https://www.instagram.com/${contact.instagram}`
  const phoneHref = contact.phoneHref || `tel:+${contact.whatsapp}`
  const lead = fulfilment.leadDays?.standard ?? 2

  const promises = [
    {
      icon: CalendarCheck,
      title: 'Baked to order',
      line: `${lead} days’ notice for most orders`,
    },
    {
      icon: Truck,
      title: `Delivery in ${brand.city}`,
      line: fulfilment.freeDeliveryOver
        ? `Free over ${money(fulfilment.freeDeliveryOver)}`
        : `From ${money(fulfilment.deliveryFee)}`,
    },
    {
      icon: Wallet,
      title: 'Pay your way',
      line: fulfilment.payments.slice(0, 3).join(', '),
    },
    {
      icon: MapPin,
      title: 'Made by hand',
      line: `In ${brand.city}, ${brand.country}`,
    },
  ]

  return (
    <footer className="bg-deep text-on-deep">
      {/* ------------------------------------------------ promises */}
      <div className="border-y border-on-deep/12">
        <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, line }, i) => (
            <li
              key={title}
              className={[
                'flex flex-col items-center px-3 py-9 text-center',
                i % 2 === 1 ? 'border-l border-on-deep/12' : '',
                i >= 2 ? 'border-t border-on-deep/12 lg:border-t-0' : '',
                i === 2 ? 'lg:border-l' : '',
              ].join(' ')}
            >
              <Icon size={22} strokeWidth={1.1} className="text-accent" aria-hidden="true" />
              <p className="eyebrow mt-4 text-[0.62rem] text-on-deep">{title}</p>
              <p className="mt-1.5 text-[0.78rem] text-on-deep/65">{line}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* ------------------------------------------------- columns */}
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" aria-label="Dussa BakeLab — home" className="inline-block">
            <BrandLogo className="h-32 w-32" />
          </Link>
          <p className="mt-6 max-w-xs font-display text-[1.25rem] font-light leading-snug text-on-deep">
            {brand.description}
          </p>
          <div className="mt-7 flex gap-5 text-on-deep/80">
            <a
              href={whatsappEnquiryLink()}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-opacity hover:opacity-60"
              aria-label="Message Dussa BakeLab on WhatsApp"
            >
              <WhatsAppIcon size={19} />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-opacity hover:opacity-60"
              aria-label="Dussa BakeLab on Instagram"
            >
              <InstagramIcon size={19} strokeWidth={1.4} />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="transition-opacity hover:opacity-60"
              aria-label="Email Dussa BakeLab"
            >
              <Mail size={19} strokeWidth={1.4} />
            </a>
          </div>
        </div>

        <nav aria-label="Menu">
          <h3 className="eyebrow text-[0.62rem] text-accent">Our menu</h3>
          <ul className="mt-5 space-y-3 text-[0.88rem]">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/creations?category=${c.id}`}
                  className="text-on-deep/75 transition-colors hover:text-on-deep"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h3 className="eyebrow text-[0.62rem] text-accent">The bakery</h3>
          <ul className="mt-5 space-y-3 text-[0.88rem]">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-on-deep/75 transition-colors hover:text-on-deep">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/admin" className="text-on-deep/75 transition-colors hover:text-on-deep">
                Bakery dashboard
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="eyebrow text-[0.62rem] text-accent">Get in touch</h3>
          <ul className="mt-5 space-y-3 text-[0.88rem] text-on-deep/75">
            <li>
              <a href={phoneHref} className="flex items-center gap-3 transition-colors hover:text-on-deep">
                <Phone size={14} strokeWidth={1.4} className="shrink-0" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-3 transition-colors hover:text-on-deep"
              >
                <InstagramIcon size={14} strokeWidth={1.4} className="shrink-0" />@{contact.instagram}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={14} strokeWidth={1.4} className="shrink-0" />
              {contact.location}
            </li>
          </ul>

          <h3 className="eyebrow mt-9 text-[0.62rem] text-accent">Kitchen hours</h3>
          <ul className="mt-4 space-y-2 text-[0.8rem] text-on-deep/75">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-right">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ------------------------------------------- the wordmark */}
      <div className="container-x overflow-hidden border-t border-on-deep/12 pt-8">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap text-center font-sans text-[clamp(1.6rem,8.4vw,10.5rem)] md:text-[clamp(2.4rem,10.6vw,10.5rem)] font-light uppercase leading-[0.9] tracking-[0.06em] text-on-deep"
        >
          {brand.name}
        </p>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-3 py-7 text-[0.72rem] text-on-deep/65 md:flex-row">
        <p>
          © {year} {brand.name} · {brand.city}, {brand.country}
        </p>
        <p className="eyebrow text-[0.58rem] text-on-deep/60">{fulfilment.payments.join(' · ')}</p>
      </div>
    </footer>
  )
}
